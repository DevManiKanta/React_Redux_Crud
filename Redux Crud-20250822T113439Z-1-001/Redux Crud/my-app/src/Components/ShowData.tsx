import React, { useEffect, useState } from "react";
import { Box, Typography, Button } from "@mui/material";
import { useSelector, useDispatch } from "react-redux";
import { GetData } from "../MyReduxPart/MySlice";
import { RootState, AppDispatch } from "../MyReduxPart/Store";
import { DeleteData } from "../MyReduxPart/MySlice";
import { useNavigate } from "react-router-dom";

const useAppDispatch = () => useDispatch<AppDispatch>();
const ShowData = () => {
  const disptch = useAppDispatch();
  const value1 = useSelector((state: RootState) => state.MyFetchedData);
  const { Data }: any = value1;
  console.log(Data)
  const MyList = value1.MyData;
  console.log("Mylist",MyList);
    const[id,setId]=useState(0)
  useEffect(() => {
    disptch(GetData());
  }, [disptch,id]);
  const Delete = (Id: number) => {
    setId(Id)
    console.log(Id);
    disptch(DeleteData(Id));
  };
  const navigate = useNavigate();
  const MovetoUpdate = (Item: any) => {
    navigate(`/Updatedata/${Item.id}`,{ state: Item });
  };
  return (
    <Box>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-evenly",
          flexDirection: "row",
          height: "50vh",
          width: "100%",
          flexWrap: "wrap",
        }}
      >
        {MyList.map((item: any, i: number) => {
          return (
            <Box
              sx={{
                dispalay: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "20%",
                flexDirection: "row",
                borderRadius: "10px",
                margin: "15px",
                padding: "25px",
                boxShadow:
                  "rgba(14, 30, 37, 0.12) 0px 2px 4px 0px, rgba(14, 30, 37, 0.32) 0px 2px 16px 0px",
              }}
            >
              <Box sx={{ margin: "10px" }}>
                <Typography variant="h5">Employe Details</Typography>
              </Box>
              <Box>
                <Typography>Id--{item.id}</Typography>
              </Box>
              <Box>
                <Typography>Mobile--{item.mobile}</Typography>
              </Box>
              <Box>
                <Typography> Address--{item.address}</Typography>
              </Box>
              <Box>
                <Typography>UpdatedDate--{item.updatedDate}</Typography>
              </Box>
              <Box>
                <Typography>Email--{item.email}</Typography>
              </Box>
              <Box>
                <Typography>CreatedDate--{item.createdDate}</Typography>
              </Box>
              <Box sx={{ display: "flex", justifyContent: "space-evenly" }}>
                <Box>
                  <Button
                    variant="contained"
                    color="warning"
                    sx={{ margin: "10px" }}
                    onClick={() => {
                      Delete(item.id);
                    }}
                  >
                    Delete
                  </Button>
                </Box>
                <Box>
                  <Button
                    variant="contained"
                    color="info"
                    sx={{ margin: "10px" }}
                    onClick={() => MovetoUpdate(item)}
                  >
                    Update
                  </Button>
                </Box>
              </Box>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
};

export default ShowData;
