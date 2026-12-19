
import { useState } from 'react';

import { Product } from '@/types/catalog';


const productSearchableFields = ['name', 'sku'];

export function ProductsPage() {
    const [products, setProducts] = useState<Product[]>([]);


    return (
        <div>
            <h1>Hello Purshaces!</h1>
        </div>
    )

}
