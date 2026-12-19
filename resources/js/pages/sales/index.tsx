
import { useState } from 'react';

import { Product } from '@/types/catalog';

export function ProductsPage() {
    const [products, setProducts] = useState<Product[]>([]);

    return (
       <h1>
           Hello Sales!
       </h1>
    );
}
