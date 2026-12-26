
import React from "react";
import BookCard from "../../components/Shared/BookCard";
import { IBook } from "@/src/types/books.types";

const getBooks = async () => {
    const response = await fetch("http://localhost:3000/booksData.json");
    const data = await response.json();
    return data;
};

const Books = async () => {
    const booksData = await getBooks();

    return (
        <section className="container mx-auto my-20 px-4">
            <div className="text-center mb-12">
                <p className="text-sm font-semibold uppercase tracking-widest text-emerald-600">
                    Explore Our Collection
                </p>

                <h2 className="text-3xl md:text-4xl font-bold mt-2">
                    Popular Books
                </h2>

                <p className="text-gray-500 mt-3">
                    Discover your next favorite book from our collection.
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {booksData.map((book:IBook) => (
                    <BookCard key={book.bookId} book={book} />
                ))}
            </div>
        </section>
    );
};

export default Books;
