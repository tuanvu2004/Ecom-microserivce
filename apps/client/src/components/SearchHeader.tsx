"use client"

import { Search } from 'lucide-react';
import Input from './Input';
import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';

const SearchHeader = () => {
    const [value, setValue] = useState("")
    const searchParams = useSearchParams()
    const router = useRouter()
    const handleSearch = (value:string)=>{
        const params = new URLSearchParams(searchParams)
        params.set("search",value)
        router.push(`/products?${params.toString()}`,{scroll:false})
    }


    return (
        <div className="hidden sm:block w-full max-w-md font-medium ">
            <Input
                id="search-input"
                placeholder="Search..."
                type="text"
                icon={<Search className="w-5 h-5 text-gray-500 " />}
                onChange={(e) => setValue(e.target.value)}
                onKeyDown={(e) => {
                    if (e.key === "Enter") {
                        handleSearch(value)
                    }
                }}
            />
        </div>
    );
};

export default SearchHeader;