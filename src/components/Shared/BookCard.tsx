
import Image from "next/image";
import Link from "next/link";
import React from "react";

type Book = {
    bookId: number;
    bookName: string;
    author: string;
    image: string;
    review: string;
    totalPages: number;
    rating: number;
    category: string;
    tags: string[];
    publisher: string;
    yearOfPublishing: number;
};

type BookCardProps = {
    book: Book;
};

const BookCard = ({ book }: BookCardProps) => {
    return (
        <div className="card bg-base-100 shadow-md hover:shadow-xl transition-all duration-300 border border-base-200 hover:-translate-y-2">
            <figure className="bg-[#F3F4F6] px-6 pt-6 pb-4">
                <Image
                    src={book.image}
                    alt={book.bookName}
                    width={200}
                    height={260}
                    className="h-64 w-auto object-contain rounded-md"
                />
            </figure>

            <div className="card-body p-6">
                <div className="flex justify-between items-center">
                    <span className="badge badge-outline badge-success">
                        {book.category}
                    </span>

                    <span className="text-sm font-semibold text-amber-500">
                        ★ {book.rating}
                    </span>
                </div>

                <h2 className="card-title text-xl mt-2">
                    {book.bookName}
                </h2>

                <p className="text-gray-500 text-sm">
                    By {book.author}
                </p>

                <p className="text-sm text-gray-600 leading-relaxed line-clamp-3">
                    {book.review}
                </p>

                <div className="flex flex-wrap gap-2 mt-2">
                    {book.tags.map((tag) => (
                        <span key={tag} className="badge badge-ghost text-xs">
                            {tag}
                        </span>
                    ))}
                </div>

                <div className="divider my-1"></div>

                <div className="flex justify-between items-center text-sm text-gray-500">
                    <span>
                        <span className="font-semibold text-gray-700">
                            {book.totalPages}
                        </span>{" "}
                        Pages
                    </span>

                    <span>{book.yearOfPublishing}</span>
                </div>

            <Link href={`/books/${book.bookId}`} >
            <div className="card-actions mt-4">
                    <button className="btn btn-success w-full text-white">
                        View Details
                    </button>
                </div>
            </Link>
            </div>
        </div>
    );
};

export default BookCard;
