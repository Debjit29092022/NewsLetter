import BigCard from "@/components/Card/BigCard";
import SmallCard from "@/components/Card/SmallCard";
import {
  EllipsisOutlined,
  MailOutlined,
  SearchOutlined,
} from "@ant-design/icons";
import { Button, Col, Input, Row } from "antd";
import React from "react";
import Header from "../header/header";
import Dots from "../../Assest/home/dots.svg";
import Image from "next/image";
import Footer from "@/components/Footer";
import Practicals from "@/components/Practicals";
import Updates from "@/components/Updates";

function Home() {
  return (
    <div className="home-landing">
      <Header />
      <Col xs={24} className="image-dots container">
        <Image src={Dots}></Image>
      </Col>
      <Col xs={24} className="heading-home container">
        LATEST NEWSLETTER
      </Col>
      <Row className="latest-newsletter">
        <Col lg={12} className="container">
          <BigCard />
        </Col>
        <Col lg={12}>
          <Col lg={24} className="">
            <SmallCard />
          </Col>
          <Col lg={24} className="mt-20">
            <SmallCard />
          </Col>
          <Col lg={24} className="mt-20">
            <SmallCard />
          </Col>
        </Col>
      </Row>
    </div>
  );
}

export default Home;
