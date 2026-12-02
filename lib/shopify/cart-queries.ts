/** Storefront Cart API documents. The cart lives in Shopify; the site only keeps its id. */

const cartFields = /* GraphQL */ `
  fragment CartFields on Cart {
    id
    checkoutUrl
    totalQuantity
    cost {
      subtotalAmount {
        amount
        currencyCode
      }
    }
    lines(first: 100) {
      nodes {
        id
        quantity
        cost {
          totalAmount {
            amount
            currencyCode
          }
        }
        merchandise {
          ... on ProductVariant {
            id
            title
            availableForSale
            image {
              url
              altText
              width
              height
            }
            product {
              handle
              title
              featuredImage {
                url
                altText
                width
                height
              }
            }
          }
        }
      }
    }
  }
`;

const userErrors = /* GraphQL */ `
  userErrors {
    field
    message
  }
`;

export const getCartQuery = /* GraphQL */ `
  query Cart($id: ID!) {
    cart(id: $id) {
      ...CartFields
    }
  }
  ${cartFields}
`;

export const cartCreateMutation = /* GraphQL */ `
  mutation CartCreate($lines: [CartLineInput!], $country: CountryCode) {
    cartCreate(input: { lines: $lines, buyerIdentity: { countryCode: $country } }) {
      cart {
        ...CartFields
      }
      ${userErrors}
    }
  }
  ${cartFields}
`;

export const cartLinesAddMutation = /* GraphQL */ `
  mutation CartLinesAdd($cartId: ID!, $lines: [CartLineInput!]!) {
    cartLinesAdd(cartId: $cartId, lines: $lines) {
      cart {
        ...CartFields
      }
      ${userErrors}
    }
  }
  ${cartFields}
`;

export const cartLinesUpdateMutation = /* GraphQL */ `
  mutation CartLinesUpdate($cartId: ID!, $lines: [CartLineUpdateInput!]!) {
    cartLinesUpdate(cartId: $cartId, lines: $lines) {
      cart {
        ...CartFields
      }
      ${userErrors}
    }
  }
  ${cartFields}
`;

export const cartLinesRemoveMutation = /* GraphQL */ `
  mutation CartLinesRemove($cartId: ID!, $lineIds: [ID!]!) {
    cartLinesRemove(cartId: $cartId, lineIds: $lineIds) {
      cart {
        ...CartFields
      }
      ${userErrors}
    }
  }
  ${cartFields}
`;

/** Sets the delivery country, so Shopify checkout opens with it selected. */
export const cartBuyerIdentityUpdateMutation = /* GraphQL */ `
  mutation CartBuyerIdentityUpdate($cartId: ID!, $country: CountryCode!) {
    cartBuyerIdentityUpdate(cartId: $cartId, buyerIdentity: { countryCode: $country }) {
      cart {
        ...CartFields
      }
      ${userErrors}
    }
  }
  ${cartFields}
`;
