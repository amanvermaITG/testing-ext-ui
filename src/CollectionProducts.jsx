import {
  reactExtension,
  Banner,
  BlockStack,
  Checkbox,
  Text,
  useApi,
  useInstructions,
  useTranslate,
  useApplyCartLinesChange,
  InlineLayout,
  View,
  Spinner,
  BlockLayout,
  ProductThumbnail,
  Button,
  Heading
} from "@shopify/ui-extensions-react/checkout";
import { useState,useEffect } from "react";

export default reactExtension("purchase.checkout.reductions.render-after", () => (
  <Extension />
));

function Extension() {
    const translate = useTranslate();
    const { extension, query } = useApi();
    const instructions = useInstructions();
    const [productData, setProductData] = useState([]);
    const [loader, setLoader] = useState(true);
    const changeCartLine = useApplyCartLinesChange();
    const handle = 'hydrogen';

     useEffect(() => {
            async function getData() {
                const res = await query(
                    `query myquery{
                        collectionByHandle(handle:"${handle}"){
                            products(first: 5) {
                            edges {
                                node {
                                id
                                title
                                description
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
                                 featuredImage {
                                    id
                                    src
                                }
                                variants(first: 1) {
                                    nodes{
                                        id
                                    }

                                }   
                                }
                            }
                            }
                        }
                    }`
                );
    
                
                setLoader(false);
                products = res?.data?.collectionByHandle?.products?.edges || [];
                setProductData(products.map((edge) => edge.node));
                console.log("prodd-",products)
            }
          
    
            getData();
        }, []);

        function addCartlines(id) {
            changeCartLine({ merchandiseId: id, quantity: 1, type: 'addCartLine' });
          }

  return (
   <>
   
    <BlockLayout rows={["fill"]} blockAlignment="center">
        <View padding="base">
            <Heading>Featured Collection</Heading>
        </View>
    </BlockLayout>
    {loader ? (
                    <BlockLayout rows={["fill"]} blockAlignment="center">
                        <View border="base" padding="base">
                            <Spinner />
                        </View>
                    </BlockLayout>
                ) : (
                    
                    productData.map((product) => (
                        <InlineLayout
                            key={product.id}
                            border="base"
                            columns={["20%", "30%","20%", "30%"]}
                            blockAlignment="center"
                        >
                            <View padding="base">
                                <ProductThumbnail source={product.featuredImage?.src} />
                            </View>
                            <View padding="base">
                                <Text>{product.title}</Text>
                            </View>
                            <View padding="base">
                                <Text>${product.priceRange.minVariantPrice.amount}</Text>
                            </View>
                            <View padding="base">
                                <Button 
                                onPress={() =>  addCartlines(product.variants.nodes[0].id)
                                } 
                                appearance="monochrome">
                                Add To Cart
                                </Button>
                            </View>
                        </InlineLayout>
                    ))
                )}
   </>
  );

}