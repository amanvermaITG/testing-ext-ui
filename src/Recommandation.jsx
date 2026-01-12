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
    useApplyCartLinesChange,
    InlineLayout,
    View,
    Spinner,
    BlockLayout,
    ProductThumbnail,
    Button,
} from "@shopify/ui-extensions-react/checkout";

import { useState, useEffect } from "react";

// 1. Choose an extension target
export default reactExtension("purchase.checkout.reductions.render-before", () => (
    <Extension />
));

function Extension() {
    const translate = useTranslate();
    const { extension, query } = useApi();
    const instructions = useInstructions();
    const [productData, setProductData] = useState([]);
    const [loader, setLoader] = useState(true);
    const changeCartLine = useApplyCartLinesChange();
    const [productQty, setProductQty] = useState(1);

    useEffect(() => {
        async function getData() {
            const product = await query(
                `query MyQuery {
                    nodes(ids: ["gid://shopify/Product/9582966145321", "gid://shopify/Product/9582966407465","gid://shopify/Product/9582966473001"]) {
                        ... on Product {
                            id
                            title
                            featuredImage {
                                id
                                src
                            }
                            priceRange {
                                minVariantPrice {
                                    amount
                                }
                            }
                            variants(first: 1) {
                                nodes{
                                    id
                                }
                               
                            }    
                        }
                    }
                }`
            );

            setProductData(product.data.nodes || []);
            setLoader(false);
            console.log(product.data.nodes)
        }

        getData();
    }, []);

    
  function addCartlines(id) {
    changeCartLine({ merchandiseId: id, quantity: 1, type: 'addCartLine' });
  }

    return (
        <>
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


