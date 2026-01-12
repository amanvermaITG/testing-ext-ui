import {
  reactExtension,
  Banner,
  BlockStack,
  Checkbox,
  Text,
  useApi,
  useApplyAttributeChange,
  useInstructions,
  useTranslate,
  useAttributeValues
} from "@shopify/ui-extensions-react/checkout";

// 1. Choose an extension target
export default reactExtension("purchase.checkout.header.render-after", () => (
  <Extension />
));

function Extension() {
    const [cartNote] = useAttributeValues(['custom_note']);

    console.log(cartNote);
    // const customNote = cartAttributes.find(
    //           (attribute) => attribute.key === 'custom_note'
    //         )?.value;

  return ( 
    <>
    <BlockStack border={"dotted"} padding={"tight"}>
        {cartNote ? (
            <Text>Custom Note: {cartNote}</Text>
            ) : (
            <Text>No custom note provided.</Text>
        )}
    </BlockStack>
    </>

   
  );


}




// import {
//     render,
//     useCartAttributes,
//     BlockStack,
//     Text,
//   } from '@shopify/checkout-ui-extensions-react';
  
//   render('Checkout::Dynamic::Render', () => <App />);
  
//   function App() {
//     const cartAttributes = useCartAttributes();
  
//     // Retrieve the custom cart attribute
//     const customNote = cartAttributes.find(
//       (attribute) => attribute.key === 'custom_note'
//     )?.value;
  
//     return (
//       <BlockStack spacing="loose">
//         {customNote ? (
//           <Text>Custom Note: {customNote}</Text>
//         ) : (
//           <Text>No custom note provided.</Text>
//         )}
//       </BlockStack>
//     );
//   }
  