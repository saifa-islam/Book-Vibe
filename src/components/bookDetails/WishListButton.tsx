
'use client';

import { BooksContext } from '@/src/context/BooksContext';
import { IBook } from '@/src/types/books.types';
import React, { useContext } from 'react';
import { toast } from 'react-toastify';

const WishListButton = ({ book }: { book: IBook }) => {

    const { wishlist, setWishlist } = useContext(BooksContext);

    const handleWishList = () => {
        setWishlist([...wishlist, book]);
        toast.success(`You have added "${book.bookName}" to your wishlist`);
    };

    return (
        <div>
            <button
                className="btn btn-success text-white w-full md:w-auto px-10"
                onClick={handleWishList}
            >
                Add to Wishlist
            </button>
        </div>
    );
};

export default WishListButton;
