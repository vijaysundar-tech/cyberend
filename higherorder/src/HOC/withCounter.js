import React, { useState } from "react";

const WithCounter = (WrappedComponent) => {
    const ComponentWithCounter = (props) => {
        const [count, setCount] = useState(0); 

        const handleIncrement = () => {
            setCount(prev => prev + 1);
        };

        return (
            <WrappedComponent
                count={count}
                handleIncrement={handleIncrement}
                {...props}
            />
        );
    }

    return ComponentWithCounter;
};

export default WithCounter;
