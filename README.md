# LMS Server

## Installation Steps

### Follow these steps to clone and set up the starter project:

1. **Clone the project:** Open your terminal or command prompt and run the following command to clone the project repository:

   ```bash
   git clone https://github.com/moazzemhossainnahid/lms-server.git
   ```

2. **Navigate into the project directory:** Use the `cd` command to navigate into the project directory:

   ```bash
   cd lms-server
   ```

3. **Install project dependencies:** Next, install the project dependencies by running the following command:

   ```bash
   yarn install
   ```

4. **Start the project in development server:**

   ```bash
   yarn dev
   ```

## API Routes

### Auth & User

**SignUp (Post)**
- Endpoint: `https://lms-server-sigma.vercel.app/api/v1/auth/signup`

   ```json
   {
       "name": "John Doe",
       "email": "johndoe@example.com",
       "password": "securepassword"
   }
   ```

   Response:

   ```json
   {
       "statusCode": 200,
       "success": true,
       "message": "User created successfully!",
       "data": {
           "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...."
       }
   }
   ```

**LogIn (Post)**
- Endpoint: `https://lms-server-sigma.vercel.app/api/v1/auth/login`

   ```json
   {
       "email": "johndoe@example.com",
       "password": "securepassword"
   }
   ```

   Response:

   ```json
   {
       "statusCode": 200,
       "success": true,
       "message": "User logged in successfully!",
       "data": {
           "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...."
       }
   }
   ```

**Get All User (Only allowed for Super Admin & Admin) (Get)**
- Endpoint: `https://lms-server-sigma.vercel.app/api/v1/users`

   Response:

   ```json
   {
       "statusCode": 200,
       "success": true,
       "message": "Users fetched successfully",
       "data": [
           {
               "_id": "6505bdb2f64f2d4ae44b719f",
               "name": "John Doe",
               "email": "johndoe@example.com",
               "phoneNumber": "123-456-7890",
               "role": "admin",
               "profileImg": "https://example.com/profile.jpg",
               "address": "123 Main Street, City",
               "socialAcc": {
                   "facebook": "https://www.facebook.com/johndoe",
                   "linkedIn": "https://www.linkedin.com/in/johndoe",
                   "_id": "6505bdb2f64f2d4ae44b71a0"
               },
               "createdAt": "2023-09-16T14:37:38.851Z",
               "updatedAt": "2023-09-16T14:37:38.851Z",
               "__v": 0,
               "id": "6505bdb2f64f2d4ae44b719f"
           },
           {...},
           {...}
       ]
   }
   ```

After a successful login/signup on the Front-end, you have to set accessToken in local storage. After that when you want to access routes for specific role, Send that accessToken in headers to verify whether the logged user is an admin or user => `Authorization: accessToken`

**Get Single User (Allowed for Super Admin, Admin & Logged User) (Get)**
User can see only his data.
- Endpoint: `https://lms-server-sigma.vercel.app/api/v1/users/:id`

   Response:

   ```json
   {
       "statusCode": 200,
       "success": true,
       "message": "User fetched successfully",
       "data": {
           "_id": "6505bdb2f64f2d4ae44b719f",
           "name": "John Doe",
           "email": "johndoe@example.com",
           "phoneNumber": "123-456-7890",
           "role": "admin",
           "profileImg": "https://example.com/profile.jpg",
           "address": "123 Main Street, City",
           "socialAcc": {
               "facebook": "https://www.facebook.com/johndoe",
               "linkedIn": "https://www.linkedin.com/in/johndoe",
               "_id": "6505bdb2f64f2d4ae44b71a0"
           },
           "createdAt": "2023-09-16T14:37:38.851Z",
           "updatedAt": "2023-09-16T14:37:38.851Z",
           "__v": 0,
           "id": "6505bdb2f64f2d4ae44b719f"
       }
   }
   ```

**Update User (Only Allowed for Logged User) (Patch)**
- Endpoint: `https://lms-server-sigma.vercel.app/api/v1/users/:id`

**Delete User (Only Allowed for Logged User) (Delete)**
- Endpoint: `https://lms-server-sigma.vercel.app/api/v1/users/:id`


**Change User Role (Only Allowed for Super Admin) (Patch)**
- Endpoint: `https://lms-server-sigma.vercel.app/api/v1/users/change-role/:id`

   To make a user an admin:

   ```json
   {
       "role": "admin"
   }
   ```

   To make an admin a user:

   ```json
   {
       "role": "user"
   }
   ```
   

### Courses

**Add Course (Only admin can add course) (Post)**
- Endpoint: `https://lms-server-sigma.vercel.app/api/v1/courses/add-course`

   Example Request Body:

   ```json
   {
       "title": "Course 3",
       "rating": 4.8,
       "price": 39.99,
       "thumbnail": "course3.jpg",
       "totalEnrolled": 1200,
       "totalLessons": 25,
       "duration": "5h 0m",
       "type": "Medium",
       "instructor": "Bob Johnson",
       "instructorImg": "bob_johnson.jpg",
       "category": "Data Science"
   }
   ```

**Get All Course (Get)**
- Endpoint: `https://lms-server-sigma.vercel.app/api/v1/courses`

   Response:

   ```json
   {
       "statusCode": 200,
       "success": true,
       "message": "Courses retrieved successfully!",
       "meta": {
           "page": 1,
           "limit": 10,
           "total": 2
       },
       "data": [
           {
               "_id": "6506a83e3ea0113f7e4a9936",
               "title": "Course 2",
               "rating": 4,
               "price": 19.99,
               "thumbnail": "course2.jpg",
               "totalEnrolled": 800,
               "totalLessons": 15,
               "duration": "3h 15m",
               "type": "Advanced",
               "instructor": "Jane Smith",
               "instructorImg": "jane_smith.jpg",
               "category": "Design",
               "createdAt": "2023-09-17T07:18:22.687Z",
               "updatedAt": "2023-09-17T07:18:22.687Z",
               "__v": 0,
               "id": "6506a83e3ea0113f7e4a9936"
           },
           {...}
       ]
   }
   ```

**Get Single Course (Get)**
- Endpoint: `https://lms-server-sigma.vercel.app/api/v1/courses/:id`

   Response:

   ```json
   {
       "statusCode": 200,
       "success": true,
       "message": "Course retrieved successfully!",
       "data": {
           "_id": "6506a83e3ea0113f7e4a9936",
           "title": "Course 2",
           "rating": 4,
           "price": 19.99,
           "thumbnail": "course2.jpg",
           "totalEnrolled": 800,
           "totalLessons": 15,
           "duration": "3h 15m",
           "type": "Advanced",
           "instructor": "Jane Smith",
           "instructorImg": "jane_smith.jpg",
           "category": "Design",
           "createdAt": "2023-09-17T07:18:22.687Z",
           "updatedAt": "2023-09-17T07:18:22.687Z",
           "__v": 0,
           "id": "6506a83e3ea0113f7e4a9936"
       }
   }
   ```

**Update Course (Only admin can update course) (Patch)**
- Endpoint: `https://lms-server-sigma.vercel.app/api/v1/courses/:id`

**Delete Course (Only admin can delete course) (Delete)**
- Endpoint: `https://lms-server-sigma.vercel.app/api/v1/courses/:id`
