module.exports=[2572,23456,67303,e=>{"use strict";var t=e.i(65044);let r={minutes:60,hours:3600,days:86400};e.s(["f",0,function(e,i,s,o){return(...n)=>(0,t.unstable_cache)(()=>s(...n),[e,JSON.stringify(n)],{revalidate:r[i],tags:o(...n)})()}],2572);var i=e.i(12892);class s extends Error{constructor(){super("Shopify is not connected yet. See docs/ENVIRONMENT_SETUP.md."),this.name="ShopifyNotConfiguredError"}}class o extends Error{status;constructor(e,t){super(e),this.status=t,this.name="ShopifyRequestError"}}async function n(e,t={},r={}){let a=r.env??(0,i.f)(),l=r.fetchImpl??fetch;if(!a.SHOPIFY_STORE_DOMAIN||!a.SHOPIFY_STOREFRONT_PRIVATE_TOKEN)throw new s;let c=`https://${a.SHOPIFY_STORE_DOMAIN}/api/${a.SHOPIFY_STOREFRONT_API_VERSION}/graphql.json`,d=await l(c,{method:"POST",headers:{"Content-Type":"application/json","Shopify-Storefront-Private-Token":a.SHOPIFY_STOREFRONT_PRIVATE_TOKEN,...r.headers},body:JSON.stringify({query:e,variables:t})});if(!d.ok)throw new o(`Storefront API responded ${d.status}`,d.status);let u=await d.json();if(u.errors?.length)throw new o(u.errors.map(e=>e.message).join("; "));if(!u.data)throw new o("Storefront API returned no data");return u.data}e.s(["v",0,s,"N",0,n],23456);let a=`
  fragment ImageFields on Image {
    url
    altText
    width
    height
  }
`,l=`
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
  ${a}
`,c=`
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
  ${l}
`,d=`
  query AllProducts($first: Int!, $sortKey: ProductSortKeys, $reverse: Boolean) {
    products(first: $first, sortKey: $sortKey, reverse: $reverse) {
      nodes {
        ...ProductCardFields
      }
    }
  }
  ${l}
`,u=`
  query FinderCollection($handle: String!, $filters: [ProductFilter!]) {
    collection(handle: $handle) {
      products(first: 100, filters: $filters) {
        nodes {
          ...ProductCardFields
        }
      }
    }
  }
  ${l}
`,f=`
  query FinderAll($query: String) {
    products(first: 100, query: $query, sortKey: BEST_SELLING) {
      nodes {
        ...ProductCardFields
      }
    }
  }
  ${l}
`,p=`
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
  ${l}
`,h=`
  query ProductsById($ids: [ID!]!) {
    nodes(ids: $ids) {
      ... on Product {
        ...ProductCardFields
      }
    }
  }
  ${l}
`,y=`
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
  ${l}
`,g=`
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
  ${l}
`,$=`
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
`,P=`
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
  ${a}
`,S=`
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
  ${a}
`,v=`
  query Page($handle: String!) {
    page(handle: $handle) {
      title
      body
    }
  }
`;e.s(["r",0,d,"w",0,S,"j",0,c,"W",0,f,"k",0,u,"f",0,P,"n",0,v,"G",0,p,"l",0,g,"T",0,h,"H",0,m,"b",0,y,"X",0,$],67303)},68721,e=>{"use strict";let t=e=>e.href.split("/").pop(),r=[{slug:"all",shopifyHandle:"all",title:"All gifts",intro:"Every gift in the boutique, in one place.",path:"/collections/all"},...[{label:"Personalized Gifts",href:"/collections/personalized-gifts",description:"Names, dates and photos"},{label:"Luxury Gifts",href:"/collections/luxury-gifts",description:"Statement pieces to treasure"},{label:"Fashion Gifts",href:"/collections/fashion-gifts",description:"Accessories and style"},{label:"Home & Lifestyle",href:"/collections/home-lifestyle",description:"Comfort, décor and rituals"},{label:"Seasonal & Festival",href:"/collections/seasonal-festival",description:"For every celebration"},{label:"Kids' Gifts",href:"/collections/kids-gifts",description:"Play, learning and wonder"},{label:"Corporate Gifts",href:"/collections/corporate-gifts",description:"For teams and clients"}].map(e=>({slug:t(e),shopifyHandle:t(e),title:e.label,intro:e.description??"",path:e.href}))],i=[{label:"Birthday",href:"/occasions/birthday"},{label:"Anniversary",href:"/occasions/anniversary"},{label:"Wedding",href:"/occasions/wedding"},{label:"Christmas",href:"/occasions/christmas"},{label:"Valentine's Day",href:"/occasions/valentines-day"},{label:"New Year",href:"/occasions/new-year"},{label:"Halloween",href:"/occasions/halloween"},{label:"Thank You",href:"/occasions/thank-you"}].map(e=>({slug:t(e),shopifyHandle:`${t(e)}-gifts`,title:`${e.label} gifts`,intro:"Thoughtful gifts, chosen for the occasion.",path:e.href})),s=[{label:"For Her",href:"/recipients/for-her"},{label:"For Him",href:"/recipients/for-him"},{label:"For Kids",href:"/recipients/for-kids"},{label:"For Couples",href:"/recipients/for-couples"},{label:"For Teams",href:"/recipients/for-teams"}].map(e=>({slug:t(e),shopifyHandle:`gifts-${t(e)}`,title:`Gifts ${e.label.toLowerCase()}`,intro:"Ideas chosen with them in mind.",path:e.href}));e.s(["k",0,r,"D",0,i,"F",0,function(e){let t=[...r,...i,...s].find(t=>t.shopifyHandle===e);return t?.path??null},"_",0,s],68721)},35187,e=>{"use strict";var t=e.i(2572),r=e.i(23456),i=e.i(67303),s=e.i(68721);let o={featured:{sortKey:"COLLECTION_DEFAULT",reverse:!1},newest:{sortKey:"CREATED",reverse:!0},"price-asc":{sortKey:"PRICE",reverse:!1},"price-desc":{sortKey:"PRICE",reverse:!0}},n={featured:{sortKey:"BEST_SELLING",reverse:!1},newest:{sortKey:"CREATED_AT",reverse:!0},"price-asc":{sortKey:"PRICE",reverse:!1},"price-desc":{sortKey:"PRICE",reverse:!0}};async function a(e){try{return{status:"ok",data:await e()}}catch(e){if(e instanceof r.v)return{status:"not-connected"};throw e}}let l=(0,t.f)("getCollection","hours",async function(e,t="featured"){return a(async()=>{if("all"===e)return{handle:"all",title:"All gifts",description:"",products:(await (0,r.N)(i.r,{first:100,...n[t]})).products.nodes};let s=await (0,r.N)(i.j,{handle:e,first:100,...o[t]});return s.collection?{...s.collection,products:s.collection.products.nodes}:null})},e=>["products",`collection:${e}`]);(0,t.f)("getProduct","hours",async function(e){return a(async()=>{var t;let s=await (0,r.N)(i.l,{handle:e});return s.product?{...t=s.product,images:t.images.nodes,models:(t.media?.nodes??[]).flatMap(e=>{let t=e.sources?.find(e=>"model/gltf-binary"===e.mimeType);return t?[{url:t.url,alt:e.alt??null,previewImage:e.previewImage??null}]:[]}),options:t.options.map(e=>({name:e.name,values:e.optionValues.map(e=>e.name)})),variants:t.variants.nodes}:null})},e=>["products",`product:${e}`]),(0,t.f)("searchProducts","minutes",async function(e){return a(async()=>(await (0,r.N)(i.H,{query:e,first:48})).search.nodes.filter(e=>"handle"in e))},()=>["products"]);let c=(0,t.f)("getSearchSuggestions","minutes",async function(e){return a(async()=>{let t=(await (0,r.N)(i.G,{query:e,limit:6})).predictiveSearch;return{queries:(t?.queries??[]).map(e=>e.text).slice(0,4),products:(t?.products??[]).slice(0,6),collections:(t?.collections??[]).flatMap(e=>{let t=(0,s.F)(e.handle);return t?[{title:e.title,path:t}]:[]})}})},()=>["products"]),d=(0,t.f)("getProductsById","minutes",async function(e){return a(async()=>e.length?(await (0,r.N)(i.T,{ids:e})).nodes.filter(e=>!!e&&"handle"in e):[])},()=>["products"]);(0,t.f)("getCustomerAccountUrl","days",async function(){return a(async()=>{let e=(await (0,r.N)(i.b,{})).shop.id.split("/").pop();if(!e||!/^\d+$/.test(e))throw Error("Unexpected shop id from Shopify");return`https://shopify.com/${e}/account`})},()=>["shop"]),(0,t.f)("findGifts","hours",async function(e,t,s){return a(async()=>(function(e){if(!e.length)return[];let[t,...r]=e,i=r.map(e=>new Set(e.map(e=>e.id)));return t.filter(e=>i.every(t=>t.has(e.id)))})(e.length?await Promise.all(e.map(async e=>{let s=await (0,r.N)(i.k,{handle:e,filters:t});return s.collection?.products.nodes??[]})):[(await (0,r.N)(i.W,{query:s||null})).products.nodes]).filter(e=>e.availableForSale))},e=>["products",...e.map(e=>`collection:${e}`)]);let u=(0,t.f)("getMagazineArticles","hours",async function(){return a(async()=>{let e=await (0,r.N)(i.f);return e.blog?.articles.nodes??[]})},()=>["magazine"]);(0,t.f)("getArticle","hours",async function(e){return a(async()=>{let t=await (0,r.N)(i.w,{handle:e});return t.blog?.articleByHandle??null})},e=>["magazine",`article:${e}`]);let f={privacy:"privacyPolicy",terms:"termsOfService",shipping:"shippingPolicy",returns:"refundPolicy"};(0,t.f)("getPolicy","hours",async function(e){return a(async()=>{let t=f[e];return t?(await (0,r.N)(i.X)).shop[t]??null:(await (0,r.N)(i.n,{handle:`${e}-policy`})).page})},()=>["policies"]),e.s(["O",0,l,"k",0,u,"a",0,d,"E",0,c],35187)}];

//# sourceMappingURL=lib_1z65ov9f0bjn9._.js.map