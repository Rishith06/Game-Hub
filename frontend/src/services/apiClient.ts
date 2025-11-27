import axios from "axios";
import React from "react";

const axiosInstance = axios.create({ baseURL: "http://127.0.0.1:8000/api/" });

class apiClient <T>{
  endpoint: string;

  constructor(endpoint: string) {
    this.endpoint = endpoint;
  }

  getAll = async () => {
    const res = await axiosInstance.get<T[]>(this.endpoint) ;
    // axios.get("ur")
    // console.log(res)
    return res.data;
  };

  get = async (slug:string) => {
    const res = await axiosInstance.get<T>(this.endpoint + '/' + slug) ;
    // console.log('x')
    // console.log(res.data)
    return res.data;
  }
}


export default apiClient;
