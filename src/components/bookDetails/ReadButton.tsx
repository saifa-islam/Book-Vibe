'use client';
import { BooksContext } from '@/src/context/BooksContext';
import { IBook } from '@/src/types/books.types';
import React, { useContext } from 'react';
import { toast } from 'react-toastify';



const ReadButton = ({book}:{book:IBook}) => {

    const {readBooks, setReadBooks} = useContext(BooksContext)


   const handleReadBook =()=>{

    setReadBooks([...readBooks,book]);
    toast.success(`You have read "${book.bookName}"`);

   };
   
    return (
        <div>
              <button className="btn btn-success text-white w-full md:w-auto px-10" 
              onClick={()=> handleReadBook()}
              >
                            Read This Book
              </button>
        </div>
    );
};

export default ReadButton;