import app from './src/index.ts';
const port = process.env.PORT || 8080;
app.listen(port, () => {
    console.log("the server is running at port: ", port);
});
//# sourceMappingURL=server.js.map