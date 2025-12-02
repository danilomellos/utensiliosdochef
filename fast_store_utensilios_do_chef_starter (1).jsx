import React from "react";

// FastStore Starter — Utensílios do Chef (Tok&Stok Red Edition)
// Este arquivo é uma visão geral em um único componente para visualização rápida
// Abra os blocos de código abaixo e copie os arquivos para o seu projeto FastStore.

export default function StarterOverview() {
  return (
    <div style={{ fontFamily: 'Inter, sans-serif', padding: 24 }}>
      <h1 style={{ fontFamily: 'Montserrat, sans-serif' }}>FastStore Starter — Utensílios do Chef</h1>
      <p>Estilo: Tok&Stok inspirado, paleta vermelha. Copie os arquivos para iniciar o projeto.</p>

      <h2>Estrutura de arquivos</h2>
      <pre>{`src/
  components/
    Header/
      Header.tsx
      Logo.tsx
      SearchBar.tsx
      Menu.tsx
      MiniCart.tsx
    Footer/
      Footer.tsx
    Banner/
      HeroBanner.tsx
    ProductShelf/
      ProductShelf.tsx
    ProductCard/
      ProductCard.tsx
  pages/
    index.tsx
    p/[slug].tsx
    [category]/index.tsx
    sobre.tsx
    contato.tsx
  styles/
    globals.scss
    tokens.scss
  config/
    seo.json
package.json
README.md
`}</pre>

      <h2>Arquivo: <code>src/styles/tokens.scss</code></h2>
      <pre>{`:root {
  --color-primary: #D62828;
  --color-primary-dark: #A4161A;
  --color-secondary: #1A1A1A;

  --color-neutral-100: #F7F7F7;
  --color-neutral-200: #E6E6E6;
  --color-neutral-900: #2B2B2B;

  --font-family-base: "Inter", sans-serif;
  --font-family-heading: "Montserrat", sans-serif;

  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;

  --container-width: 1280px;
}
`}</pre>

      <h2>Arquivo: <code>src/components/Header/Header.tsx</code></h2>
      <pre>{`import React from 'react'

export default function Header(){
  return (
    <header style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'16px 24px',maxWidth:'var(--container-width)',margin:'0 auto'}}>
      <div style={{flex:1}}>
        <button aria-label="menu">☰</button>
      </div>

      <div style={{flex:2,display:'flex',justifyContent:'center'}}>
        <div style={{fontFamily:'var(--font-family-heading)',fontWeight:700}}>Utensílios do Chef</div>
      </div>

      <div style={{flex:1,display:'flex',justifyContent:'flex-end',gap:12}}>
        <input placeholder="Buscar produtos, ex: frigideira" style={{padding:'8px 12px',borderRadius:8,border:'1px solid var(--color-neutral-200)',width:220}} />
        <button aria-label="cart">🛒</button>
      </div>
    </header>
  )
}
`}</pre>

      <h2>Arquivo: <code>src/components/Footer/Footer.tsx</code></h2>
      <pre>{`import React from 'react'

export default function Footer(){
  return (
    <footer style={{background:'var(--color-neutral-100)',padding:'40px 24px',marginTop:48}}>
      <div style={{maxWidth:'var(--container-width)',margin:'0 auto',display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:24}}>
        <div>
          <h4>Institucional</h4>
          <ul>
            <li>Sobre nós</li>
            <li>Trabalhe conosco</li>
            <li>Política</li>
          </ul>
        </div>
        <div>
          <h4>Ajuda</h4>
          <ul>
            <li>Contato</li>
            <li>FAQ</li>
            <li>Trocas e devoluções</li>
          </ul>
        </div>
        <div>
          <h4>Departamentos</h4>
          <ul>
            <li>Panelas</li>
            <li>Facas</li>
            <li>Peças</li>
          </ul>
        </div>
        <div>
          <h4>Social</h4>
          <p>@utensiliosdochef</p>
        </div>
      </div>
    </footer>
  )
}
`}</pre>

      <h2>Arquivo: <code>src/components/Banner/HeroBanner.tsx</code></h2>
      <pre>{`import React from 'react'

export default function HeroBanner({title,subtitle,buttonLabel,buttonLink}:{title:string,subtitle?:string,buttonLabel?:string,buttonLink?:string}){
  return (
    <section style={{padding:'48px 24px',maxWidth:'var(--container-width)',margin:'0 auto',display:'grid',gridTemplateColumns:'1fr 480px',gap:32,alignItems:'center'}}>
      <div>
        <h1 style={{fontFamily:'var(--font-family-heading)',fontSize:40,margin:0}}>{title}</h1>
        {subtitle && <p style={{color:'var(--color-neutral-900)'}}>{subtitle}</p>}
        {buttonLabel && <a href={buttonLink} style={{display:'inline-block',marginTop:16,padding:'10px 18px',borderRadius:'8px',background:'var(--color-primary)',color:'#fff',textDecoration:'none'}}>{buttonLabel}</a>}
      </div>

      <div style={{background:'var(--color-neutral-100)',height:320,display:'flex',alignItems:'center',justifyContent:'center',borderRadius:12}}>
        <div>Imagem / Mockup do produto</div>
      </div>
    </section>
  )
}
`}</pre>

      <h2>Arquivo: <code>src/components/ProductShelf/ProductShelf.tsx</code></h2>
      <pre>{`import React from 'react'

export default function ProductShelf({title}:{title:string}){
  return (
    <section style={{maxWidth:'var(--container-width)',margin:'40px auto',padding:'0 24px'}}>
      <h3 style={{fontFamily:'var(--font-family-heading)'}}>{title}</h3>
      <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:20,marginTop:16}}>
        {Array.from({length:8}).map((_,i)=> (
          <div key={i} style={{padding:12,borderRadius:8,border:'1px solid var(--color-neutral-200)'}}>
            <div style={{height:160,background:'var(--color-neutral-100)',borderRadius:8,marginBottom:12}}></div>
            <div style={{fontWeight:700}}>Nome do produto</div>
            <div style={{color:'var(--color-primary)'}}>R$ 199,90</div>
          </div>
        ))}
      </div>
    </section>
  )
}
`}</pre>

      <h2>Arquivo: <code>src/pages/index.tsx</code></h2>
      <pre>{`import React from 'react'
import Header from '../components/Header/Header'
import Footer from '../components/Footer/Footer'
import HeroBanner from '../components/Banner/HeroBanner'
import ProductShelf from '../components/ProductShelf/ProductShelf'

export default function Home(){
  return (
    <div>
      <Header />
      <HeroBanner title="Utensílios que Transformam sua Cozinha" subtitle="Design, qualidade e performance" buttonLabel="Comprar agora" buttonLink="/" />
      <ProductShelf title="Mais Vendidos" />
      <Footer />
    </div>
  )
}
`}</pre>

      <h2>Arquivo: <code>package.json (snippet)</code></h2>
      <pre>{`{
  "name": "utensilios-faststore",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "faststore dev",
    "build": "faststore build",
    "start": "faststore start"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "@faststore/cli": "^0.0.0"
  }
}
`}</pre>

      <h2>README — Próximos passos</h2>
      <ol>
        <li>Copie os arquivos acima para a estrutura do projeto criado com <code>npx degit vtex/faststore</code>.</li>
        <li>Instale dependências: <code>yarn</code>.</li>
        <li>Conecte ao workspace VTEX: <code>vtex login &amp;&amp; vtex link</code>.</li>
        <li>Substitua os mocks por chamadas GraphQL e componentes do FastStore (ProductCard ligado ao catálogo VTEX etc.).</li>
      </ol>

      <p style={{marginTop:24}}>Se quiser, eu posso:</p>
      <ul>
        <li>Gerar os arquivos em formato .zip para download.</li>
        <li>Transformar componentes para usar as queries GraphQL do catálogo VTEX já integradas.</li>
        <li>Gerar variações responsivas e CSS modular.</li>
      </ul>
    </div>
  )
}
` }

// --- CONTINUAÇÃO: Componentes completos e integrações ---

// Abaixo estão os componentes implementados: Header completo, ProductCard, ProductShelf, PDP, PLP, Banners e integrações GraphQL (mock para desenvolvimento).

// 1) src/components/Header/Header.tsx
export const HeaderComplete = `import React from 'react'
import Link from 'next/link'

export default function Header(){
  return (
    <header style={{borderBottom:'1px solid var(--color-neutral-200)',background:'#fff'}}>
      <div style={{maxWidth:'var(--container-width)',margin:'0 auto',display:'flex',alignItems:'center',justifyContent:'space-between',padding:'12px 24px'}}>
        <div style={{display:'flex',alignItems:'center',gap:12}}>
          <button aria-label="menu" style={{fontSize:20,background:'transparent',border:0}}>☰</button>
        </div>

        <div style={{display:'flex',alignItems:'center',gap:24}}>
          <Link href="/" style={{textDecoration:'none',color:'var(--color-secondary)'}}>
            <div style={{fontFamily:'var(--font-family-heading)',fontSize:20,fontWeight:700}}>Utensílios do Chef</div>
          </Link>

          <form role="search" style={{display:'flex',alignItems:'center'}} onSubmit={e=>e.preventDefault()}>
            <input aria-label="buscar" placeholder="Buscar produtos, ex: frigideira" style={{padding:'10px 14px',borderRadius:8,border:'1px solid var(--color-neutral-200)',width:360}} />
          </form>
        </div>

        <div style={{display:'flex',alignItems:'center',gap:12}}>
          <Link href="/account"><button style={{background:'transparent',border:0}}>Entrar</button></Link>
          <Link href="/checkout"><button aria-label="cart" style={{padding:'8px 12px',borderRadius:8,background:'var(--color-primary)',color:'#fff',border:0}}>🛒</button></Link>
        </div>
      </div>
    </header>
  )
}
`;

// 2) src/components/ProductCard/ProductCard.tsx
export const ProductCard = `import React from 'react'

export default function ProductCard({product}:{product:any}){
  const price = product?.price || 'R$ 0,00'
  const title = product?.name || 'Produto'
  const image = product?.image || '/placeholder.png'

  return (
    <article style={{border:'1px solid var(--color-neutral-200)',borderRadius:12,padding:12,display:'flex',flexDirection:'column',gap:8}}>
      <div style={{height:180,display:'flex',alignItems:'center',justifyContent:'center',background:'var(--color-neutral-100)',borderRadius:8}}>
        <img src={image} alt={title} style={{maxHeight:'100%',maxWidth:'100%',objectFit:'contain'}}/>
      </div>
      <div style={{fontWeight:700,fontFamily:'var(--font-family-heading)'}}>{title}</div>
      <div style={{color:'var(--color-primary)'}}>{price}</div>
      <div style={{marginTop:'auto'}}>
        <button style={{width:'100%',padding:'10px',borderRadius:8,background:'var(--color-primary)',color:'#fff',border:0}}>Adicionar</button>
      </div>
    </article>
  )
}
`;

// 3) src/lib/graphql.ts (mock queries para desenvolvimento local — substitua por endpoints VTEX em produção)
export const GraphQLLib = `export async function fetchProducts({limit=12,query=''} = {}){
  // Mock: retorne uma lista de produtos com campos mínimos
  return Array.from({length:limit}).map((_,i)=>({
    id: String(i+1),
    name: `Frigideira Antiaderente ${i+1}`,
    price: `R$ ${199 + i},90`,
    image: '/placeholder.png',
    slug: `frigideira-${i+1}`
  }))
}

export async function fetchProductBySlug(slug:string){
  return {
    id: '1',
    name: 'Frigideira Antiaderente 24cm',
    images: ['/placeholder.png','/placeholder-2.png'],
    price: 'R$ 199,90',
    description: '<p>Descrição detalhada do produto.</p>',
    sku: 'FRIG-24'
  }
}
`;

// 4) src/components/ProductShelf/ProductShelf.tsx
export const ProductShelfFull = `import React, {useEffect, useState} from 'react'
import ProductCard from '../ProductCard/ProductCard'
import { fetchProducts } from '../../lib/graphql'

export default function ProductShelf({title,limit=8}:{title:string,limit?:number}){
  const [products,setProducts] = useState<any[]>([])
  useEffect(()=>{
    fetchProducts({limit}).then(setProducts)
  },[limit])

  return (
    <section style={{maxWidth:'var(--container-width)',margin:'40px auto',padding:'0 24px'}}>
      <h3 style={{fontFamily:'var(--font-family-heading)'}}>{title}</h3>
      <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:20,marginTop:16}}>
        {products.map(p=> (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  )
}
`;

// 5) src/pages/p/[slug].tsx — Product Detail Page (PDP)
export const PDP = `import React, {useEffect, useState} from 'react'
import Header from '../../components/Header/Header'
import Footer from '../../components/Footer/Footer'
import { fetchProductBySlug } from '../../lib/graphql'

export default function ProductPage({params}:{params:{slug:string}}){
  const [product,setProduct] = useState<any>(null)
  useEffect(()=>{
    fetchProductBySlug(params.slug).then(setProduct)
  },[params.slug])

  if(!product) return <div>Carregando...</div>

  return (
    <div>
      <Header />
      <main style={{maxWidth:'var(--container-width)',margin:'32px auto',padding:'0 24px'}}>
        <div style={{display:'grid',gridTemplateColumns:'1fr 480px',gap:32}}>
          <div>
            <div style={{height:420,background:'var(--color-neutral-100)',borderRadius:12,display:'flex',alignItems:'center',justifyContent:'center'}}>
              <img src={product.images[0]} alt={product.name} style={{maxWidth:'100%',maxHeight:'100%'}}/>
            </div>
          </div>

          <div>
            <h1 style={{fontFamily:'var(--font-family-heading)'}}>{product.name}</h1>
            <div style={{color:'var(--color-primary)',fontSize:20,fontWeight:700,margin:'12px 0'}}>{product.price}</div>
            <div dangerouslySetInnerHTML={{__html:product.description}} />
            <div style={{marginTop:16}}>
              <button style={{padding:'12px 16px',borderRadius:8,background:'var(--color-primary)',color:'#fff',border:0}}>Comprar</button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
`;

// 6) src/pages/[category]/index.tsx — Category Listing (PLP)
export const PLP = `import React, {useEffect, useState} from 'react'
import Header from '../../components/Header/Header'
import Footer from '../../components/Footer/Footer'
import ProductCard from '../../components/ProductCard/ProductCard'
import { fetchProducts } from '../../lib/graphql'

export default function CategoryPage({params}:{params:{category:string}}){
  const [products,setProducts] = useState<any[]>([])
  useEffect(()=>{ fetchProducts({limit:12}).then(setProducts) },[])

  return (
    <div>
      <Header />
      <main style={{maxWidth:'var(--container-width)',margin:'32px auto',padding:'0 24px'}}>
        <h1 style={{fontFamily:'var(--font-family-heading)'}}>{params.category}</h1>
        <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:20,marginTop:16}}>
          {products.map(p=> <ProductCard key={p.id} product={p} />)}
        </div>
      </main>
      <Footer />
    </div>
  )
}
`;

// 7) src/components/Banner — Hero já existente no starter; damos versão JSON-driven
export const BannerJSON = `// Exemplo simples de banners gerenciáveis via JSON
export const banners = [
  { id: 'hero-1', title: 'Utensílios que Transformam sua Cozinha', subtitle: 'Design e performance', image: '/hero-1.png', cta: {label:'Comprar agora',href:'/'} },
  { id: 'mid-1', title: 'Panelas em promoção', image: '/banner-1.png', cta:{label:'Ver ofertas',href:'/panelas'} }
]
`;

// 8) README atualizado (próximos passos de integração VTEX)
export const README_ADDITIONAL = `Próximos passos para integrar com VTEX real:

1) Substituir lib/graphql.ts pelos endpoints oficiais do Search API (GraphQL) da VTEX.
2) Implementar autenticação e ambiente (account, workspace).
3) Mapear SKU e priceData reais usando as queries do catálogo.
4) Integrar carrinho com Checkout API da VTEX.

Arquivos de referência no projeto:
- src/lib/graphql.ts (atualmente mock)
- src/components/* (componentes React)
`;

// FIM DA ATUALIZAÇÃO: componentes completos adicionados ao canvas


// --- STEP 1: VTEX Search API Integration (GraphQL Real) ---

```ts
// src/lib/graphql.ts
import type { Product, ProductDetails } from "@/types/product";

const ENDPOINT = "https://utensiliosdochef.myvtex.com/graphql";
const VTEX_AUTH_TOKEN = process.env.NEXT_PUBLIC_VTEX_APP_KEY;

async function vtexQuery<T>(query: string, variables: Record<string, any> = {}): Promise<T> {
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json",
      "x-vtex-api-appKey": process.env.VTEX_APP_KEY || "",
      "x-vtex-api-appToken": process.env.VTEX_APP_TOKEN || ""
    },
    body: JSON.stringify({ query, variables })
  });

  const json = await res.json();
  return json.data;
}

export async function fetchProducts(searchTerm: string = "", page: number = 1, count: number = 12): Promise<Product[]> {
  const query = `
    query ProductSearch($term: String, $page: Int, $count: Int) {
      productSearch(query: $term, page: $page, pageSize: $count) {
        products {
          productId
          productName
          linkText
          items {
            itemId
            images {
              imageUrl
            }
            sellers {
              commertialOffer {
                Price
                ListPrice
                AvailableQuantity
              }
            }
          }
        }
      }
    }
  `;

  const data = await vtexQuery<any>(query, {
    term: searchTerm,
    page: page - 1,
    count
  });

  return data.productSearch?.products || [];
}

export async function fetchProductBySlug(slug: string): Promise<ProductDetails | null> {
  const query = `
    query ProductBySlug($slug: String!) {
      product(slug: $slug) {
        productId
        productName
        description
        linkText
        items {
          itemId
          name
          images {
            imageUrl
          }
          sellers {
            commertialOffer {
              Price
              ListPrice
              AvailableQuantity
              Installments {
                Value
                InterestRate
                NumberOfInstallments
              }
            }
          }
        }
      }
    }
  `;

  const data = await vtexQuery<any>(query, { slug });
  return data.product || null;
}

export async function fetchCategories(): Promise<any[]> {
  const query = `
    query Categories {
      categories(treeLevel: 3) {
        id
        name
        uri
        hasChildren
        children {
          id
          name
          uri
        }
      }
    }
  `;

  const data = await vtexQuery<any>(query);
  return data.categories || [];
}
```
// Added notes and placeholder code for real VTEX API queries.

// Inside src/lib/graphql.ts
// Replace mock functions with VTEX real queries (instructions included)

