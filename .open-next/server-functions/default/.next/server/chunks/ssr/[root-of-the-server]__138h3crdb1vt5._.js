module.exports=[70406,(a,b,c)=>{b.exports=a.x("next/dist/compiled/@opentelemetry/api",()=>require("next/dist/compiled/@opentelemetry/api"))},81111,(a,b,c)=>{b.exports=a.x("node:stream",()=>require("node:stream"))},62958,a=>{"use strict";var b=a.i(22935),c=a.i(51132),d=a.i(37936),e=a.i(26972),f=a.i(54757),f=f,g=f,h=a.i(15573),i=a.i(13095);let j=e.z.object({email:f.email().max(200),consent:g.literal("yes"),website:g.literal("").optional()});async function k(a,b){let c=j.safeParse(Object.fromEntries(b));if(!c.success){let a=c.error.issues[0]?.path[0];return"website"===a?{status:"done"}:{status:"error",message:"consent"===a?"Please tick the box to agree to our emails.":"Please enter a valid email address."}}try{return await (0,h.q)(c.data.email.toLowerCase()),{status:"done"}}catch(a){if(a instanceof h.N)return{status:"error",message:"Sign-ups open when we launch."};return console.error("Newsletter sign-up failed",a.message),{status:"error",message:"We couldn't sign you up just now. Please try again."}}}(0,i.ensureServerEntryExports)([k]),(0,d.registerServerReference)(k,"60b703253829f5ef72a9052f750e240c9e0a7f82da",null),a.s(["40189af07486a714fc03106236b6c8294d90e34b39",()=>c.f,"60b703253829f5ef72a9052f750e240c9e0a7f82da",0,k,"60bdee2597638c204e85b3ebf0c240230fcefee071",()=>b.C],62958)},15573,a=>{"use strict";var b=a.i(7779);class c extends Error{constructor(){super("Newsletter sign-up is not set up."),this.name="NewsletterNotConfiguredError"}}function d(a=(0,b.f)()){return!!(a.SHOPIFY_STORE_DOMAIN&&a.SHOPIFY_ADMIN_ACCESS_TOKEN)}let e=`
  mutation NewsletterCreate($input: CustomerInput!) {
    customerCreate(input: $input) {
      customer {
        id
      }
      userErrors {
        field
        message
      }
    }
  }
`,f=`
  query NewsletterFind($query: String!) {
    customers(first: 1, query: $query) {
      nodes {
        id
      }
    }
  }
`,g=`
  mutation NewsletterConsent($input: CustomerEmailMarketingConsentUpdateInput!) {
    customerEmailMarketingConsentUpdate(input: $input) {
      userErrors {
        field
        message
      }
    }
  }
`;async function h(a,i={}){let j=i.env??(0,b.f)();if(!d(j))throw new c;let k=i.fetchImpl??fetch,l=`https://${j.SHOPIFY_STORE_DOMAIN}/admin/api/${j.SHOPIFY_STOREFRONT_API_VERSION}/graphql.json`;async function m(a,b){let c=await k(l,{method:"POST",headers:{"Content-Type":"application/json","X-Shopify-Access-Token":j.SHOPIFY_ADMIN_ACCESS_TOKEN},body:JSON.stringify({query:a,variables:b})});if(!c.ok)throw Error(`Admin API responded ${c.status}`);let d=await c.json();if(d.errors?.length||!d.data)throw Error("Admin API returned an error");return d.data}let n={marketingState:"SUBSCRIBED",marketingOptInLevel:"SINGLE_OPT_IN",consentUpdatedAt:(i.now??new Date).toISOString()},o=(await m(e,{input:{email:a,emailMarketingConsent:n,tags:["newsletter"]}})).customerCreate.userErrors;if(!o.length)return;if(!o.some(a=>/taken/i.test(a.message)))throw Error("Shopify rejected the sign-up");let p=await m(f,{query:`email:"${a.replace(/["\\]/g,"")}"`}),q=p.customers.nodes[0]?.id;if(!q)throw Error("Existing customer not found");if((await m(g,{input:{customerId:q,emailMarketingConsent:n}})).customerEmailMarketingConsentUpdate.userErrors.length)throw Error("Shopify rejected the consent update")}a.s(["N",0,c,"O",0,d,"q",0,h])}];

//# sourceMappingURL=%5Broot-of-the-server%5D__138h3crdb1vt5._.js.map