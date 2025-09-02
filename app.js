
    const parent = React.createElement("div",{id:"parent"},
        [
            React.createElement("div",{id:"child"}, [
            React.createElement("h1",{},"i am brijesh"),
            React.createElement("h2",{},"hello i am brijesh"),]
            ),[React.createElement("div",{id:"child"}, [
            React.createElement("h1",{},"i am brijesh"),
            React.createElement("h2",{},"hello i am brijesh"),]
        )]
        ]); 
        

        const root = ReactDOM.createRoot(document.getElementById("root"));

        console.log(parent);

        root.render(parent);