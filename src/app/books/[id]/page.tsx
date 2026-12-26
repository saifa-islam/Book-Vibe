
import ReadButton from '@/src/components/bookDetails/ReadButton';
import { IBook } from '@/src/types/books.types';
import Image from 'next/image';
import React from 'react';

interface IBookDetailsPageProps {
    params: Promise<{
        id: string;
    }>;
}

const getBooks = async (): Promise<IBook[]> => {
  try {
    const response = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/booksData.json`
    );
        const data = await response.json();
        return data;
    
  } catch (error) {
    console.error("Error fetching books data:",error);
    return [];
  }
};

const BookDetailsPage = async ({ params }: IBookDetailsPageProps) => {
    const { id } = await params;
    const booksData = await getBooks();

    const book = booksData.find(
        (book: IBook) => String(book.bookId) === id
    );

    if (!book) {
        return (
            <div className="container mx-auto px-4 py-20 text-center">
                <h2 className="text-3xl font-bold">Book Not Found</h2>
                <p className="text-gray-500 mt-3">
                    Sorry, we couldn't find this book.
                </p>
            </div>
        );
    }

    return (
        <section className="container mx-auto px-4 py-16">
            <div className="card lg:card-side bg-base-100 shadow-xl border border-base-200 overflow-hidden">

                {/* Book Cover */}
                <figure className="lg:w-2/5 bg-gradient-to-br from-emerald-50 to-teal-100 p-10 flex items-center justify-center">
                    <Image
                        src={book.image}
                        alt={book.bookName}
                        width={350}
                        height={450}
                        className="w-auto h-[350px] md:h-[420px] object-contain rounded-xl shadow-2xl hover:scale-105 transition-transform duration-300"
                        priority
                    />
                </figure>

                {/* Book Information */}
                <div className="card-body lg:w-3/5 p-6 md:p-10">

                    {/* Category and Rating */}
                    <div className="flex flex-wrap justify-between items-center gap-3">
                        <span className="badge badge-success badge-outline px-4 py-3 font-semibold">
                            {book.category}
                        </span>

                        <span className="text-amber-500 font-bold text-lg">
                            ★ {book.rating} / 5
                        </span>
                    </div>

                    {/* Title */}
                    <h1 className="text-3xl md:text-4xl font-bold mt-4 leading-tight">
                        {book.bookName}
                    </h1>

                    <p className="text-gray-500 text-lg">
                        By <span className="font-semibold text-gray-700">{book.author}</span>
                    </p>

                    <div className="divider"></div>

                    {/* Review */}
                    <div>
                        <h3 className="text-xl font-bold mb-3">
                            About This Book
                        </h3>
                        <p className="text-gray-600 leading-8 text-justify">
                            {book.review}
                        </p>
                    </div>

                    {/* Tags */}
                    <div className="mt-5">
                        <h3 className="font-bold mb-3">Genres & Tags</h3>
                        <div className="flex flex-wrap gap-2">
                            {book.tags.map((tag) => (
                                <span
                                    key={tag}
                                    className="badge badge-lg badge-ghost text-emerald-700"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="divider"></div>

                    {/* Additional Details */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-5">
                        <div>
                            <p className="text-sm text-gray-400">Total Pages</p>
                            <p className="font-bold text-lg">{book.totalPages}</p>
                        </div>

                        <div>
                            <p className="text-sm text-gray-400">Published</p>
                            <p className="font-bold text-lg">{book.yearOfPublishing}</p>
                        </div>

                        <div>
                            <p className="text-sm text-gray-400">Publisher</p>
                            <p className="font-bold text-lg">{book.publisher}</p>
                        </div>
                    </div>

                    {/* Action Button */}
                    <div className="card-actions mt-8">
               
                            <ReadButton book={book}/>
                        <button className="btn btn-success text-white w-full md:w-auto px-10">
                            Wishlist
                        </button>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default BookDetailsPage;
