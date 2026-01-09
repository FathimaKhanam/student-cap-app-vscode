namespace studentmanagement;

entity Students {
    key ID      : UUID;
        Name    : String(100);
        Dept    : String(50);
        Email   : String(100);
}

entity Courses {
    key ID      : UUID;
        Name    : String(100);
        Credits : Integer;
}

entity Enrollments {
    key ID        : UUID;
        student    : Association to Students;
        course     : Association to Courses;
        Marks      : Integer;
}
