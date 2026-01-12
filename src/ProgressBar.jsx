import {
    reactExtension,
    Banner,
    Text,
    useApi,
    useTranslate,
    Progress,
    useApplyDiscountCodeChange,
    useTotalAmount,
    BlockLayout,
    View
} from "@shopify/ui-extensions-react/checkout";
import { useState, useEffect } from "react";


export default reactExtension("purchase.checkout.cart-line-list.render-after", () => (
    <Extension />
));

function Extension() {
    const translate = useTranslate();
    const { applyDiscountCode } = useApi();
    const totalAmount = useTotalAmount();
    const discountGoal = 1000;
    const applyDiscountChange = useApplyDiscountCodeChange();
    const [progress, setProgress] = useState(0);
    const [couponApplied, setCouponApplied] = useState(false);

    useEffect(() => {
        const amount = totalAmount?.amount || 0;
        const calculatedProgress = Math.min((amount / discountGoal) * 100, 100);
        setProgress(calculatedProgress);
        if (calculatedProgress >= 100 && !couponApplied) {
            applyFreeShippingCoupon();
        }
        else if (calculatedProgress < 100 && couponApplied) {
            applyDiscountChange({ code: "Free-shipping", type: "removeDiscountCode" });
            setCouponApplied(false);
        }

    }, [totalAmount, couponApplied]);

    const applyFreeShippingCoupon = async () => {
        applyDiscountChange({ code: "Free-shipping", type: "addDiscountCode" });
        setCouponApplied(true);
    };

    return (
        <>
            <Text>Discount Progress</Text>
           
                <Progress
                    value={progress}
                    max={100}
                    accessibilityLabel="Progress towards discount goal"
                />
                <BlockLayout > 
                {progress >= 100 ? (
                    <View padding="base">
                        <Banner status="success">
                            Congratulations! You've unlocked free shipping!
                        </Banner>
                    </View>
                ) : (
                    <View padding="base">
                        <Text>
                            Spend ${discountGoal - Math.floor(totalAmount?.amount || 0)} more to reach your discount goal!
                        </Text>
                    </View>
                )}
            </BlockLayout>
        </>
    );

}



