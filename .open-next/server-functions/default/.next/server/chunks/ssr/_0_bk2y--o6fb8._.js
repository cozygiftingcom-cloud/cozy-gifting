module.exports=[91204,14731,a=>{"use strict";var b=a.i(76056);let c=a=>a.href.split("/").pop(),d=[{slug:"all",shopifyHandle:"all",title:"All gifts",intro:"Every gift in the boutique, in one place.",path:"/collections/all"},...b.o.map(a=>({slug:c(a),shopifyHandle:c(a),title:a.label,intro:a.description??"",path:a.href}))],e=b.U.map(a=>({slug:c(a),shopifyHandle:`${c(a)}-gifts`,title:`${a.label} gifts`,intro:"Thoughtful gifts, chosen for the occasion.",path:a.href})),f=b.E.map(a=>({slug:c(a),shopifyHandle:`gifts-${c(a)}`,title:`Gifts ${a.label.toLowerCase()}`,intro:"Ideas chosen with them in mind.",path:a.href}));a.s(["k",0,d,"I",0,function(a,b){return a.find(a=>a.slug===b)},"D",0,e,"F",0,function(a){let b=[...d,...e,...f].find(b=>b.shopifyHandle===a);return b?.path??null},"_",0,f],14731);let g=[{slug:"under-25",label:"Under $25",min:0,max:25},{slug:"25-50",label:"$25 to $50",min:25,max:50},{slug:"50-100",label:"$50 to $100",min:50,max:100},{slug:"100-250",label:"$100 to $250",min:100,max:250},{slug:"250-plus",label:"$250 and up",min:250,max:null}],h=a=>"string"==typeof a?a:void 0;a.s(["V",0,g,"F",0,a=>!!(a.recipient||a.occasion||a.budget),"A",0,function(a){if(!a.length)return[];let[b,...c]=a,d=c.map(a=>new Set(a.map(a=>a.id)));return b.filter(a=>d.every(b=>b.has(a.id)))},"x",0,function(a){let b=h(a.who),c=h(a.occasion),d=h(a.budget);return{recipient:f.find(a=>a.slug===b)??null,occasion:e.find(a=>a.slug===c)??null,budget:g.find(a=>a.slug===d)??null}},"b",0,function(a){return a?[{price:null===a.max?{min:a.min}:{min:a.min,max:a.max}}]:[]},"_",0,function(a){return a?null===a.max?`variants.price:>=${a.min}`:`variants.price:>=${a.min} AND variants.price:<=${a.max}`:""}],91204)},99254,36290,a=>{"use strict";var b=a.i(18558);let c={minutes:60,hours:3600,days:86400};a.s(["f",0,function(a,d,e,f){return(...g)=>(0,b.unstable_cache)(()=>e(...g),[a,JSON.stringify(g)],{revalidate:c[d],tags:f(...g)})()}],99254);let d=`
  fragment ImageFields on Image {
    url
    altText
    width
    height
  }
`,e=`
  fragment ProductCardFields on Product {
    id
    handle
    title
    availableForSale
    featuredImage {
      ...ImageFields
    }
    priceRange {
      minVariantPrice {
        amount
        currencyCode
      }
      maxVariantPrice {
        amount
        currencyCode
      }
    }
  }
  ${d}
`,f=`
  query Collection($handle: String!, $first: Int!, $sortKey: ProductCollectionSortKeys, $reverse: Boolean) {
    collection(handle: $handle) {
      handle
      title
      description
      products(first: $first, sortKey: $sortKey, reverse: $reverse) {
        nodes {
          ...ProductCardFields
        }
      }
    }
  }
  ${e}
`,g=`
  query AllProducts($first: Int!, $sortKey: ProductSortKeys, $reverse: Boolean) {
    products(first: $first, sortKey: $sortKey, reverse: $reverse) {
      nodes {
        ...ProductCardFields
      }
    }
  }
  ${e}
`,h=`
  query FinderCollection($handle: String!, $filters: [ProductFilter!]) {
    collection(handle: $handle) {
      products(first: 100, filters: $filters) {
        nodes {
          ...ProductCardFields
        }
      }
    }
  }
  ${e}
`,i=`
  query FinderAll($query: String) {
    products(first: 100, query: $query, sortKey: BEST_SELLING) {
      nodes {
        ...ProductCardFields
      }
    }
  }
  ${e}
`,j=`
  query PredictiveSearch($query: String!, $limit: Int!) {
    predictiveSearch(query: $query, limit: $limit, types: [QUERY, PRODUCT, COLLECTION]) {
      queries {
        text
      }
      products {
        ...ProductCardFields
      }
      collections {
        handle
        title
      }
    }
  }
  ${e}
`,k=`
  query ProductsById($ids: [ID!]!) {
    nodes(ids: $ids) {
      ... on Product {
        ...ProductCardFields
      }
    }
  }
  ${e}
`,l=`
  query ShopId {
    shop {
      id
    }
  }
`,m=`
  query Search($query: String!, $first: Int!) {
    search(query: $query, first: $first, types: [PRODUCT]) {
      nodes {
        ... on Product {
          ...ProductCardFields
        }
      }
    }
  }
  ${e}
`,n=`
  query Product($handle: String!) {
    product(handle: $handle) {
      ...ProductCardFields
      descriptionHtml
      vendor
      productType
      tags
      images(first: 10) {
        nodes {
          ...ImageFields
        }
      }
      media(first: 10) {
        nodes {
          ... on Model3d {
            alt
            sources {
              url
              mimeType
            }
            previewImage {
              ...ImageFields
            }
          }
        }
      }
      options {
        name
        optionValues {
          name
        }
      }
      variants(first: 100) {
        nodes {
          id
          title
          availableForSale
          price {
            amount
            currencyCode
          }
          compareAtPrice {
            amount
            currencyCode
          }
          selectedOptions {
            name
            value
          }
        }
      }
      seo {
        title
        description
      }
    }
  }
  ${e}
`,o=`
  query ShopPolicies {
    shop {
      privacyPolicy {
        title
        body
      }
      termsOfService {
        title
        body
      }
      shippingPolicy {
        title
        body
      }
      refundPolicy {
        title
        body
      }
    }
  }
`,p=`
  query Magazine {
    blog(handle: "magazine") {
      articles(first: 24, sortKey: PUBLISHED_AT, reverse: true) {
        nodes {
          handle
          title
          excerpt
          publishedAt
          image {
            ...ImageFields
          }
        }
      }
    }
  }
  ${d}
`,q=`
  query Article($handle: String!) {
    blog(handle: "magazine") {
      articleByHandle(handle: $handle) {
        handle
        title
        excerpt
        publishedAt
        contentHtml
        image {
          ...ImageFields
        }
        authorV2 {
          name
        }
        seo {
          title
          description
        }
      }
    }
  }
  ${d}
`,r=`
  query Page($handle: String!) {
    page(handle: $handle) {
      title
      body
    }
  }
`;a.s(["r",0,g,"w",0,q,"j",0,f,"W",0,i,"k",0,h,"f",0,p,"n",0,r,"G",0,j,"l",0,n,"T",0,k,"H",0,m,"b",0,l,"X",0,o],36290)},12281,a=>{"use strict";var b=a.i(99254),c=a.i(87704),d=a.i(36290),e=a.i(14731),f=a.i(91204);let g={featured:{sortKey:"COLLECTION_DEFAULT",reverse:!1},newest:{sortKey:"CREATED",reverse:!0},"price-asc":{sortKey:"PRICE",reverse:!1},"price-desc":{sortKey:"PRICE",reverse:!0}},h={featured:{sortKey:"BEST_SELLING",reverse:!1},newest:{sortKey:"CREATED_AT",reverse:!0},"price-asc":{sortKey:"PRICE",reverse:!1},"price-desc":{sortKey:"PRICE",reverse:!0}};async function i(a){try{return{status:"ok",data:await a()}}catch(a){if(a instanceof c.v)return{status:"not-connected"};throw a}}let j=(0,b.f)("getCollection","hours",async function(a,b="featured"){return i(async()=>{if("all"===a)return{handle:"all",title:"All gifts",description:"",products:(await (0,c.N)(d.r,{first:100,...h[b]})).products.nodes};let e=await (0,c.N)(d.j,{handle:a,first:100,...g[b]});return e.collection?{...e.collection,products:e.collection.products.nodes}:null})},a=>["products",`collection:${a}`]),k=(0,b.f)("getProduct","hours",async function(a){return i(async()=>{var b;let e=await (0,c.N)(d.l,{handle:a});return e.product?{...b=e.product,images:b.images.nodes,models:(b.media?.nodes??[]).flatMap(a=>{let b=a.sources?.find(a=>"model/gltf-binary"===a.mimeType);return b?[{url:b.url,alt:a.alt??null,previewImage:a.previewImage??null}]:[]}),options:b.options.map(a=>({name:a.name,values:a.optionValues.map(a=>a.name)})),variants:b.variants.nodes}:null})},a=>["products",`product:${a}`]),l=(0,b.f)("searchProducts","minutes",async function(a){return i(async()=>(await (0,c.N)(d.H,{query:a,first:48})).search.nodes.filter(a=>"handle"in a))},()=>["products"]);(0,b.f)("getSearchSuggestions","minutes",async function(a){return i(async()=>{let b=(await (0,c.N)(d.G,{query:a,limit:6})).predictiveSearch;return{queries:(b?.queries??[]).map(a=>a.text).slice(0,4),products:(b?.products??[]).slice(0,6),collections:(b?.collections??[]).flatMap(a=>{let b=(0,e.F)(a.handle);return b?[{title:a.title,path:b}]:[]})}})},()=>["products"]),(0,b.f)("getProductsById","minutes",async function(a){return i(async()=>a.length?(await (0,c.N)(d.T,{ids:a})).nodes.filter(a=>!!a&&"handle"in a):[])},()=>["products"]);let m=(0,b.f)("getCustomerAccountUrl","days",async function(){return i(async()=>{let a=(await (0,c.N)(d.b,{})).shop.id.split("/").pop();if(!a||!/^\d+$/.test(a))throw Error("Unexpected shop id from Shopify");return`https://shopify.com/${a}/account`})},()=>["shop"]),n=(0,b.f)("findGifts","hours",async function(a,b,e){return i(async()=>{let g=a.length?await Promise.all(a.map(async a=>{let e=await (0,c.N)(d.k,{handle:a,filters:b});return e.collection?.products.nodes??[]})):[(await (0,c.N)(d.W,{query:e||null})).products.nodes];return(0,f.A)(g).filter(a=>a.availableForSale)})},a=>["products",...a.map(a=>`collection:${a}`)]),o=(0,b.f)("getMagazineArticles","hours",async function(){return i(async()=>{let a=await (0,c.N)(d.f);return a.blog?.articles.nodes??[]})},()=>["magazine"]),p=(0,b.f)("getArticle","hours",async function(a){return i(async()=>{let b=await (0,c.N)(d.w,{handle:a});return b.blog?.articleByHandle??null})},a=>["magazine",`article:${a}`]),q={privacy:"privacyPolicy",terms:"termsOfService",shipping:"shippingPolicy",returns:"refundPolicy"},r=(0,b.f)("getPolicy","hours",async function(a){return i(async()=>{let b=q[a];return b?(await (0,c.N)(d.X)).shop[b]??null:(await (0,c.N)(d.n,{handle:`${a}-policy`})).page})},()=>["policies"]);a.s(["V",0,n,"p",0,p,"O",0,j,"W",0,m,"k",0,o,"A",0,r,"q",0,k,"r",0,l])}];

//# sourceMappingURL=_0_bk2y--o6fb8._.js.map