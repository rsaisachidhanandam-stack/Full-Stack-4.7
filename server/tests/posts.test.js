require('dotenv').config();
const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../app');
const User = require('../models/User');
const Post = require('../models/Post');
const bcrypt = require('bcryptjs');

const MONGO_URI_TEST = process.env.MONGO_URI_TEST || 'mongodb://localhost:27017/test_db';

describe('Post Routes', () => {
    let token;
    let userId;

    beforeAll(async () => {
        if (mongoose.connection.readyState === 0) {
            await mongoose.connect(MONGO_URI_TEST);
        }
        
        // Setup a test user for auth
        await User.deleteMany({});
        const hashedPassword = await bcrypt.hash('password123', 10);
        const user = await User.create({
            name: 'Post Author',
            email: 'author@example.com',
            password: hashedPassword
        });
        userId = user._id;

        // Login to get token
        const res = await request(app)
            .post('/api/auth/login')
            .send({
                email: 'author@example.com',
                password: 'password123'
            });
        token = res.body.token;
    });

    afterEach(async () => {
        await Post.deleteMany({});
    });

    afterAll(async () => {
        await mongoose.connection.close();
    });

    describe('GET /api/posts', () => {
        test('should return all posts', async () => {
            await Post.create({
                title: 'Test Post 1',
                content: 'Content 1',
                author: userId
            });

            const res = await request(app).get('/api/posts');
            expect(res.status).toBe(200);
            expect(Array.isArray(res.body)).toBeTruthy();
            expect(res.body.length).toBe(1);
        });
    });

    describe('POST /api/posts', () => {
        test('should create a new post with valid token', async () => {
            const res = await request(app)
                .post('/api/posts')
                .set('Authorization', `Bearer ${token}`)
                .send({
                    title: 'New Integration Post',
                    content: 'This post was created during tests',
                    coverImage: 'http://example.com/image.jpg'
                });

            expect(res.status).toBe(201);
            expect(res.body).toHaveProperty('title', 'New Integration Post');
            expect(res.body.author).toBe(userId.toString());
        });

        test('should fail to create post without token', async () => {
            const res = await request(app)
                .post('/api/posts')
                .send({
                    title: 'Unauthorized Post',
                    content: 'Should fail'
                });

            expect(res.status).toBe(401);
        });
    });

    describe('DELETE /api/posts/:id', () => {
        test('should delete own post', async () => {
            const post = await Post.create({
                title: 'To be deleted',
                content: 'Delete me',
                author: userId
            });

            const res = await request(app)
                .delete(`/api/posts/${post._id}`)
                .set('Authorization', `Bearer ${token}`);

            expect(res.status).toBe(200);
            expect(res.body).toHaveProperty('message', 'Post deleted successfully');
        });
    });
});
