import React, { useState,useEffect} from "react";
import { Box } from "@mui/material";
import { Typography, Button, TextField } from "@mui/material";
import { MyComstyle } from "./MyCrudStyle";
import AppleIcon from "@mui/icons-material/Apple";
import FacebookIcon from "@mui/icons-material/Facebook";
import {  useDispatch } from "react-redux";
import { AppDispatch } from "./MyReduxPart/Store";
import { useNavigate } from "react-router-dom";
import { PostData } from "./MyReduxPart/MySlice";
import { GetData } from "./MyReduxPart/MySlice";

interface Istate {
  MyInputdata: {
    id: number;
    mobile: number;
    email: string;
    address: string | undefined;
    createdDate: number;
    updatedDate: number;
  };
}

const useAppDispatch = () => useDispatch<AppDispatch>();
const MyCrud = () => {
  const [inputData, setinputData] = useState<Istate["MyInputdata"]>({
    id:  Date.now(),
    mobile: 0,
    email: "",
    address: "",
    createdDate: Date.now(),
    updatedDate: 0,
  });
  const handlenew = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target as HTMLInputElement;
    setinputData({ ...inputData,id:Date.now(), [name]: value, createdDate: Date.now(),updatedDate: 0, });
  };
  const navigate = useNavigate();
  const showdata = () => {
    navigate("/Showdata");
  };
  const dispatch = useDispatch<AppDispatch>();
   useEffect(()=>{
     dispatch(GetData())
   },[dispatch])
  const SubmitDetails = (MyInputdata: Istate["MyInputdata"]) => {
    console.log(MyInputdata);
    dispatch(PostData(MyInputdata));
    setinputData({
      id:0,
      mobile: 0,
      email: "",
      address: "",
      createdDate: 0,
      updatedDate: 0,
    });
    navigate("/Showdata");
  };

  return (
    <Box>
      <Box sx={MyComstyle.MainSignupBox}>
        <Box sx={MyComstyle.WelcomeBox}>
          <Box
            sx={{ display: "flex", alignItems: "center", textAlign: "center" }}
            onClick={showdata}
          >
            <Box>
              <Typography sx={MyComstyle.Wlcfont}>WelCome </Typography>
              <Typography>ShowData</Typography>
            </Box>
          </Box>
        </Box>
        <Box sx={{ textAlign: "center" }}>
          <Typography sx={MyComstyle.signIn}>Add Details</Typography>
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
          <Box sx={MyComstyle.fbImgBox}>
            <FacebookIcon sx={MyComstyle.fbIcon} />
          </Box>
          <Box sx={MyComstyle.appImgBox}>
            <AppleIcon sx={MyComstyle.appIcon} />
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
            value={inputData.address}
            onChange={handlenew}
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
            value={inputData.mobile}
            onChange={handlenew}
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
              value={inputData.email}
              onChange={handlenew}
            />
          </Box>
        </Box>
        <Box sx={MyComstyle.signInBtnBox}>
          <Button
            sx={MyComstyle.signInBtn}
            onClick={() => SubmitDetails(inputData)}
          >
            Send Details
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default MyCrud;
