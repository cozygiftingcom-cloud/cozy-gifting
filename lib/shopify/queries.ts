/** Storefront API GraphQL documents. Fields match lib/shopify/types.ts. */

const image = /* GraphQL */ `
  fragment ImageFields on Image {
    url
    altText
    width
    height
  }
`;

const productCard = /* GraphQL */ `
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
  ${image}
`;

export const collectionQuery = /* GraphQL */ `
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
  ${productCard}
`;

export const allProductsQuery = /* GraphQL */ `
  query AllProducts($first: Int!, $sortKey: ProductSortKeys, $reverse: Boolean) {
    products(first: $first, sortKey: $sortKey, reverse: $reverse) {
      nodes {
        ...ProductCardFields
      }
    }
  }
  ${productCard}
`;

/** Gift Finder: a collection's in-stock products, optionally within a price band. */
export const finderCollectionQuery = /* GraphQL */ `
  query FinderCollection($handle: String!, $filters: [ProductFilter!]) {
    collection(handle: $handle) {
      products(first: 100, filters: $filters) {
        nodes {
          ...ProductCardFields
        }
      }
    }
  }
  ${productCard}
`;

/** Gift Finder with no collection chosen: every product, optionally within a price band. */
export const finderAllQuery = /* GraphQL */ `
  query FinderAll($query: String) {
    products(first: 100, query: $query, sortKey: BEST_SELLING) {
      nodes {
        ...ProductCardFields
      }
    }
  }
  ${productCard}
`;

/** Suggestions while the shopper types. Shopify ranks results and ignores unpublished products. */
export const predictiveSearchQuery = /* GraphQL */ `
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
  ${productCard}
`;

/** Products by id, for the wishlist. Unpublished or deleted products come back as null. */
export const productsByIdQuery = /* GraphQL */ `
  query ProductsById($ids: [ID!]!) {
    nodes(ids: $ids) {
      ... on Product {
        ...ProductCardFields
      }
    }
  }
  ${productCard}
`;

export const shopIdQuery = /* GraphQL */ `
  query ShopId {
    shop {
      id
    }
  }
`;

export const searchQuery = /* GraphQL */ `
  query Search($query: String!, $first: Int!) {
    search(query: $query, first: $first, types: [PRODUCT]) {
      nodes {
        ... on Product {
          ...ProductCardFields
        }
      }
    }
  }
  ${productCard}
`;

export const productQuery = /* GraphQL */ `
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
  ${productCard}
`;

/** Shopify's built-in policies (edited in Shopify Admin > Settings > Policies). */
export const shopPoliciesQuery = /* GraphQL */ `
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
`;

/** Policies Shopify has no built-in field for are Shopify Pages (Online Store > Pages). */
/** Gift Magazine: articles in the Shopify blog with handle "magazine", newest first. */
export const magazineQuery = /* GraphQL */ `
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
  ${image}
`;

export const articleQuery = /* GraphQL */ `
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
  ${image}
`;

export const pageQuery = /* GraphQL */ `
  query Page($handle: String!) {
    page(handle: $handle) {
      title
      body
    }
  }
`;
