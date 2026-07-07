CREATE TABLE IF NOT EXISTS books (
    id SERIAL PRIMARY KEY,
    isbn VARCHAR(30) NOT NULL,
    title VARCHAR(255) NOT NULL,
    author VARCHAR(255) NOT NULL,
    category VARCHAR(100),
    year INTEGER,
    status VARCHAR(50)
);

INSERT INTO books 
(isbn, title, author, category, year, status)
VALUES
('9786161234567', 'Node.js Programming', 'Sirinphon', 'Programming', 2025, 'พร้อมให้ยืม');