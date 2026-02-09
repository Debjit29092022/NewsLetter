import React, { useEffect, useState } from "react";
import Header from "../../components/header/header";
import Dots from "../../Assest/home/dots.svg";
import Image from "next/image";
import image from "../../Assest/UpdatedDetail/range.svg";
import { Col, Dropdown, Input, Pagination, Row } from "antd";
import UpdateCard from "@/components/Card/UpdateCard";
import Footer from "@/components/Footer";
import StayUpdated from "../../components/StayUpdate/index";
import NewsletterTitle from "@/components/NewsLetterTitle";
import TinyCard from "@/components/Card/TinyCard";
import API from "@/api/API";
function Newsletter() {
  const [placeholder, setplaceholder] = useState("All");

  const style = {
    fontFamily: "Helvetica Neue",
    fontStyle: "normal",
    fontWeight: 700,
    fontSize: "12px",
    lineHeight: "15px",
    color: "#0E0D5C",
  };
  const items = [
    {
      label: (
        <span style={style} onClick={() => setplaceholder("All")}>
          All
        </span>
      ),
      key: "0",
    },
    {
      label: (
        <span style={style} onClick={() => setplaceholder("Middle East")}>
          Middle East{" "}
        </span>
      ),
      key: "1",
    },
    {
      label: (
        <span style={style} onClick={() => setplaceholder("Around the world")}>
          Around the world{" "}
        </span>
      ),
      key: "3",
    },
  ];
  const [response, setresponse] = useState([]);
  useEffect(() => {
    newsLetterListing();
  }, []);

  const newsLetterListing = async () => {
    const res = await API.newsLetterListing();
    setresponse(res?.data?.result);
  };

  return (
    <div className="practical-detail-main-container">
      <Header />
      <Row className="container dot">
        <Col xs={24}>
          <Image src={Dots} />
        </Col>

        <Col xs={24} className="main-heading mt-12">
          NEWSLETTERS
        </Col>
        {response?.map((item, index) => (
          <Row gutter={[]} key={index}>
            <Col lg={24}>
              <TinyCard data={item} />
            </Col>
          </Row>
        ))}
      </Row>

      <Row className="center pagination">
        {" "}
        <Pagination size="small" total={50} />
      </Row>
      <StayUpdated />
      <Footer />
    </div>
  );
}

export default Newsletter;
