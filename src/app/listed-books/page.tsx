
'use client';

import { BooksContext } from '@/src/context/BooksContext';
import React, { useContext } from 'react';

const ListedBooks = () => {
    const { readBooks } = useContext(BooksContext);

    return (
        <div className="container mx-auto my-12 px-4">
            <h2 className= "text-3xl font-bold mb-6">
                My Read Books
            </h2>

            {readBooks.length === 0 ? (
                <p className="text-gray-500">
                    You haven't added any books yet.
                </p>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {readBooks.map((book) => (
                        <div key={book.bookId} className="card bg-base-100 shadow-md p-5">
                            <h3 className="text-xl font-bold">
                                {book.bookName}
                            </h3>
                            <p className="text-gray-500">
                                By {book.author}
                            </p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ListedBooks;
