import React from "react";

class ErrorBoundary extends React.Component {
    state = {hasError : false};

    static getDerivedStateFromError(){
        return {hasError : true}
    }

    componentDidCatch(error, info){
        console.error(error, info);
    }

    render(){
        if (this.state.hasError){
            return (<p>Something went wrong</p>);
        }
       
        return this.props.children;
        
    }
}

export default ErrorBoundary;