import React, { useState, useEffect } from "react";
import { Box, Typography, TextField, Button } from "@mui/material";
import { MyComstyle } from "../MyCrudStyle";
import { useLocation } from "react-router-dom";
import { RootState } from "../MyReduxPart/Store";
import { useSelector } from "react-redux";
import { PostData } from "../MyReduxPart/MySlice";

interface Istate {
  updatedData: {
    Address: string | undefined;
    mobile: number;
    Email: string;
  };
}
const UpdateData = () => {
  const [updatedData, setUpdatedData] = useState<Istate["updatedData"]>({
    Address: "",
    mobile: 0,
    Email: "",
  });
  const { state } = useLocation();
  const transeferData = state;
  console.log(transeferData);
  const Value = useSelector((state: RootState) => state.MyFetchedData);
  const { newData }: any = Value.MyData;
  useEffect(() => {
     
  }, []);
  return (
    <Box>
      <Box sx={MyComstyle.MainSignupBox}>
        <Box sx={MyComstyle.WelcomeBox}></Box>
        <Box sx={{ textAlign: "center" }}>
          <Typography sx={MyComstyle.signIn}>Edit Details</Typography>
        </Box>
        <Box sx={MyComstyle.googleBox}>
          <Box sx={MyComstyle.GoogleImgBox}>
            <Box
              component={"img"}
              src="https://cdn-icons-png.flaticon.com/128/281/281764.png"
              sx={MyComstyle.googlIcon}
            />
            <Typography sx={MyComstyle.signinfont}>
              Sign in with google
            </Typography>
          </Box>
        </Box>
        <Box sx={MyComstyle.InputBox}>
          <Box>
            <Typography>Enter Your Address</Typography>
          </Box>
          <TextField
            placeholder="Enter your Address"
            sx={MyComstyle.textFil}
            name="address"
            type="text"
            value={updatedData.Address}
            required
          />
          <Box sx={MyComstyle.passwordBox}>
            <Typography>Enter your Mobile No</Typography>
          </Box>
          <TextField
            placeholder="Mobile No"
            type="number"
            sx={MyComstyle.textFil}
            name="mobile"
            value={updatedData.mobile}
          />
          <Box>
            <Box sx={MyComstyle.passwordBox}>
              <Typography>Enter your Email</Typography>
            </Box>
            <TextField
              placeholder="Enter Email"
              type="Email"
              sx={MyComstyle.textFil}
              name="email"
              value={updatedData.Email}
            />
          </Box>
        </Box>
        <Box sx={MyComstyle.signInBtnBox}>
          <Button variant="contained" color="success">
            Update Details
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default UpdateData;
