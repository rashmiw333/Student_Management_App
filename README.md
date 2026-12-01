Student Management System

Overview:
A full-stack Student Management System built using the MERN stack. The
application allows users to manage student records, view individual
student details, organize and analyze students through class-level
filters and sorting, and view school-wide statistics. It also includes
teacher management as an add-on feature.

Tech Stack:
Frontend:

- React.js
- JavaScript
- Redux Toolkit
- React Redux
- React Router DOM
- Bootstrap
- Axios
- React Toastify

Backend:

- Node.js
- Express.js
- MongoDB
- Mongoose
- CORS
- dotenv

Features:

1. Student Management
- Fetches and displays the list of students from the backend.
- Adds new student records.
- Displays individual student details.
- Updates existing student information.
- Deletes student records.

2. Class View
- Displays students in the class view.
- Filters students by gender.
- Sorts students by name, marks, and attendance.

3. School View
- Displays the total number of students.
- Calculates average student attendance.
- Calculates average student marks.
- Identifies the top student based on marks.

4. Teacher Management
- Adds teacher records.
- Displays the list of teachers.
- Deletes teacher records.
- Uses teacher information as part of the school-wide view and
  statistics.
  
5. State Management and Navigation
- Uses Redux Toolkit to manage student data and asynchronous API
  operations.
- Uses React Router DOM to navigate between Student, Class, School,
  and student detail/form views.
- Uses React Toastify for user feedback instead of browser alert
  messages.
  
Backend API Endpoints:

  Method   Endpoint          Description
  GET      /students       Fetch all students
  POST     /students       Add a new student
  DELETE   /students/:id   Delete a student by ID
  GET      /teachers       Fetch all teachers
  POST     /teachers       Add a new teacher
  PUT      /teachers/:id   Update a teacher
  DELETE   /teachers/:id   Delete a teacher


Application Workflow:

1. The frontend requests student data from the Express backend.
2. The backend retrieves student records from MongoDB.
3. Redux Toolkit stores the fetched data and makes it available to the
   application components.
4. Users can add, view, edit, and delete student records.
5. The Class View filters and sorts the student list.
6. The School View calculates and displays school-wide student
   statistics.
7. The teacher management feature allows users to add, view, and delete
   teacher records.
   
Learning Highlights:

- Practiced managing application-wide state using Redux Toolkit.
- Used createAsyncThunk to handle asynchronous API requests.
- Connected a React frontend to a Node.js and Express backend using
  Axios.
- Implemented CRUD operations with MongoDB and Mongoose.
- Used React Router DOM to build navigation between application views.
- Applied filtering and sorting to display student data in the Class
  View.
- Used array methods such as map, filter, and reduce to render
  records and calculate statistics.
- Integrated React Toastify to display success and error
  notifications.
- Worked with frontend and backend environment variables and
  deployment configuration.
  
Deployment:

- Frontend: https://student-management-app-weld.vercel.app/
- Backend:  https://vercel.com/rashmiw333s-projects/student_management_backend

GitHub Repositories:

- Frontend:  https://github.com/rashmiw333/Student_Management_App
- Backend:   https://github.com/rashmiw333/Student_Management_Backend

Contact:
For bugs or feature requests, please reach out to:
rashmiwankhade99@gmail.com
