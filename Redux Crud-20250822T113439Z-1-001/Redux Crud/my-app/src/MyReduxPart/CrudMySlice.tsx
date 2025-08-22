
import { createAsyncThunk,createSlice } from '@reduxjs/toolkit';


export const GetData = createAsyncThunk('FetchMyData', async ():Promise<[]> => {
    try {
     const response = await fetch("http://localhost:5000/Mydata");
     return await response.json();
     
    } catch (error) {
       throw error;
     
    }
 
 })
 export const PostData = createAsyncThunk('PostingMyData', async(MyInputdata:any) => {
   try { 
      console.log("yes",MyInputdata)
       const response = await fetch("http://localhost:5000/Mydata",{
         method: "POST",
         headers: {
         "Content-Type": "application/json",
         },
         body: JSON.stringify(MyInputdata),
         });
       return response 
      } catch (error) {
         throw error;
       
      }
 })
 export const UpdateData = createAsyncThunk('UpdateData', async ():Promise<[]> => {
    try {
     const response = await fetch("http://43.205.130.115:8081/user");
     return await response.json();
     
    } catch (error) {
       throw error;
     
    }
 
 })
 export const DeleteData = createAsyncThunk('DataDelete', async (Id:number) => {
    try { 
     const response = await fetch(`http://localhost:5000/Mydata/${Id}`,{method: "DELETE"});
     return response.json();
     
    } catch (error) {
       throw error;
     
    }
 
 })
   interface Istate{
    
      MyData:{
        id: number,
        mobile: string,
        email: string,
        address: string,
        createdDate: string,
        updatedDate: string,
      }[],
      error: string,
      loading: boolean,
   }

const initialState:Istate ={
    MyData:[],
    error:"",
    loading:false,
}


const  MyCrudSlice = createSlice({
   name: "CrudOperations",
   initialState,
   reducers: {
    DeleteData:(state,action)=>{

    }   

   },
   extraReducers: (builder) => {
     builder
     .addCase(PostData.pending, (state) => {
        state.loading = true;
   
     })
     .addCase(PostData.fulfilled, (state, action) => {
      console.log(action.payload)
      //@ts-ignore
     state.MyData.push(action.payload);
       console.log("Action",action.payload)
       state.loading = false;
     })
     .addCase(PostData.rejected, (state) => {
       state.loading = false;
     })

     .addCase(GetData.pending, (state) => {
        state.loading = true;
   
     })
     .addCase(GetData.fulfilled, (state, action) => {
      // console.log("getData",action.payload)
       state.MyData = action.payload;
       state.loading = false;
     })
     .addCase(GetData.rejected, (state) => {
       state.loading = false;
     })
     .addCase(DeleteData.fulfilled, (state,action) => {
        console.log("Action",action.payload);
        state.MyData.splice(action.payload, 1);
        
       
          
     })
   },


   
 });

 export default MyCrudSlice.reducer;
 