require('dotenv').config();
const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../app');
const User = require('../models/User');

// Use TEST database URI
const MONGO_URI_TEST = process.env.MONGO_URI_TEST || 'mongodb://localhost:27017/test_db';

describe('Auth Routes', () => {
    
    // Connect to database before running tests
    beforeAll(async () => {
        if (mongoose.connection.readyState === 0) {
            await mongoose.connect(MONGO_URI_TEST);
        }
    });

    // Cleanup: Clear Users collection after each test
    afterEach(async () => {
        await User.deleteMany({});
    });

    // Close database connection after all tests
    afterAll(async () => {
        await mongoose.connection.close();
    });

    describe('POST /api/auth/register', () => {
        test('should register a new user successfully', async () => {
            const res = await request(app)
                .post('/api/auth/register')
                .send({
                    name: 'Test User',
                    email: 'test@example.com',
                    password: 'password123'
                });

            expect(res.status).toBe(201);
            expect(res.body).toHaveProperty('token');
            expect(res.body.user).toHaveProperty('name', 'Test User');
            expect(res.body.user).toHaveProperty('email', 'test@example.com');
        });

        test('should fail to register with an existing email', async () => {
            // First register a user
            await User.create({
                name: 'Existing User',
                email: 'existing@example.com',
                password: 'password123'
            });

            const res = await request(app)
                .post('/api/auth/register')
                .send({
                    name: 'New User',
                    email: 'existing@example.com',
                    password: 'password123'
                });

            expect(res.status).toBe(400);
            expect(res.body).toHaveProperty('message', 'User already exists');
        });

        test('should fail if required fields are missing', async () => {
            const res = await request(app)
                .post('/api/auth/register')
                .send({
                    name: 'Test User'
                    // missing email and password
                });

            expect(res.status).toBe(400);
        });
    });

    describe('POST /api/auth/login', () => {
        test('should login successfully with correct credentials', async () => {
            // Pre-register a user
            const bcrypt = require('bcryptjs');
            const hashedPassword = await bcrypt.hash('password123', 10);
            await User.create({
                name: 'Login User',
                email: 'login@example.com',
                password: hashedPassword
            });

            const res = await request(app)
                .post('/api/auth/login')
                .send({
                    email: 'login@example.com',
                    password: 'password123'
                });

            expect(res.status).toBe(200);
            expect(res.body).toHaveProperty('token');
        });

        test('should fail with incorrect password', async () => {
            // Pre-register a user
            const bcrypt = require('bcryptjs');
            const hashedPassword = await bcrypt.hash('password123', 10);
            await User.create({
                name: 'Login User',
                email: 'login@example.com',
                password: hashedPassword
            });

            const res = await request(app)
                .post('/api/auth/login')
                .send({
                    email: 'login@example.com',
                    password: 'wrongpassword'
                });

            expect(res.status).toBe(400);
            expect(res.body).toHaveProperty('message', 'Invalid credentials');
        });
    });
});
