class ApiServices {
  getListProductApi() {
    const promise = axios({
      url: "https://68fed3b1e02b16d1753b83d9.mockapi.io/product",
      method: "GET",
    });
    return promise;
  }

  addProductApi(product) {
    const promise = axios({
      url: `https://68fed3b1e02b16d1753b83d9.mockapi.io/product`,
      method: "POST",
      data: product,
    });
    return promise;
  }
  deleteProductApi(id) {
    const promise = axios({
      url: `https://68fed3b1e02b16d1753b83d9.mockapi.io/product/${id}`,
      method: "DELETE",
    });
    return promise;
  }
  getProductByid(id) {
    const promise = axios({
      url: `https://68fed3b1e02b16d1753b83d9.mockapi.io/product/${id}`,
      method: "GET",
    });
    return promise;
  }
  updateProductIdApi(product){
    const promise = axios({
        url:`https://68fed3b1e02b16d1753b83d9.mockapi.io/product/${product.id}`,
        method:"PUT",
        data:product,
    });
    return promise;
  }
}
export default ApiServices;
