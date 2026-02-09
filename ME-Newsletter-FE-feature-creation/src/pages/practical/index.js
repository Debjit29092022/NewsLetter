import { Col, Row } from "antd";
import React, { useEffect, useState } from "react";
import CommonCard from "@/components/Card/TinyCard";
import Header from "@/components/header/header";
import Dots from "../../Assest/home/dots.svg";
import { ArrowLeftOutlined } from "@ant-design/icons";
import StayUpdate from "@/components/StayUpdate/index";
import Image from "next/image";
import API from "../../api/API";
import { useRouter } from "next/router";
import Footer from "@/components/Footer";
function Practical() {
  const router = useRouter();
  const [response, setresponse] = useState([]);
  useEffect(() => {
    practicalList();
  }, []);
  const practicalList = async () => {
    const res = await API.practicalList();
    setresponse(res?.data?.result);
  };

  return (
    <div className="practical-listing-main-container">
      <Header />
      <Row className="practical-listing-main-row container ">
        <Col xs={24} className="back-btn-holder">
          <ArrowLeftOutlined />{" "}
          <span onClick={() => router.back()} className="back-btn">
            Back
          </span>
        </Col>
        <Col xs={24} className="container-dots">
          <Image src={Dots} />
        </Col>
        <Col xs={24} className="practical-heading">
          PRACTICALS
        </Col>
        <Row gutter={[40, 20]}>
          {response?.map((item, index) => (
            <Col xs={24} lg={12} key={index}>
              <CommonCard share={true} data={item} />
            </Col>
          ))}
        </Row>
      </Row>
      <div className="mt-20">
        <StayUpdate />
      </div>
      <Footer />
    </div>
  );
}

export default Practical;
