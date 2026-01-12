import {
    reactExtension,
    Banner,
    useApi,
    useTranslate,
    DateField,
    View,
    BlockStack,
    useBuyerJourneyIntercept,
} from "@shopify/ui-extensions-react/checkout";

import { useState } from "react";

export default reactExtension("purchase.checkout.contact.render-after", () => (
    <Extension />
));

function Extension() {
    const translate = useTranslate();
    const { extension } = useApi();
    const [date, setDate] = useState("");
    const [error, setError] = useState("");

    const ageTarget = 18;

    useBuyerJourneyIntercept(({ canBlockProgress }) => {
        if (!canBlockProgress || !date) {
            return { behavior: "allow" };
        }

        const currentDate = new Date();
        const inputDate = new Date(date);

        if (isNaN(inputDate)) {
            return {
                behavior: "block",
                reason: "Invalid date format",
                errors: [
                    {
                        message: "Invalid date format. Please enter a valid date.",
                    },
                ],
            };
        }

        const age =
            currentDate.getFullYear() - inputDate.getFullYear() -
            (currentDate.getMonth() < inputDate.getMonth() ||
                (currentDate.getMonth() === inputDate.getMonth() &&
                    currentDate.getDate() < inputDate.getDate())
                ? 1
                : 0);

        if (age < ageTarget) {
            return {
                behavior: "block",
                reason: `Age is less than ${ageTarget}.`,
                errors: [
                    {
                        message: `You must be at least ${ageTarget} years old to place an order.`,
                    },
                ],
            };
        }

        return { behavior: "allow" };
    });

    const handleDateChange = (value) => {
        setDate(value);
        setError("");
    };

    const handleInvalidDate = () => {
        setError("Invalid date format.");
        setDate("");
    };

    return (
        <>
            <BlockStack>
                <DateField
                    label="Select your birth date"
                    value={date}
                    onChange={handleDateChange}
                    required
                    onInvalid={handleInvalidDate}
                />

                {error && (
                    <View border="base" padding="base">
                        <Banner title="Error" status="critical">
                            {error}
                        </Banner>
                    </View>
                )}
            </BlockStack>
        </>
    );
}
