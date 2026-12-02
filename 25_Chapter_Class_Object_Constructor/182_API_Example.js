class APIClient {
    constructor(baseURL) {
        this.baseURL = baseURL;
    }
    getUrl(path) {
        return this.baseURL + path;
    }
}
let staging = new APIClient("https://staging.api.com");
let prod = new APIClient("https://prod.api.com");
console.log(staging.getUrl("/users"));
console.log(prod.getUrl("/prod/users"));