using studentmanagement from '../db/schema';

service StudentService {
    entity Students as projection on studentmanagement.Students;
    entity Courses as projection on studentmanagement.Courses;
    entity Enrollments as projection on studentmanagement.Enrollments;
}
