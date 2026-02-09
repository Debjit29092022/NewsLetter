import BigCard from "@/components/Card/BigCard";
import SmallCard from "@/components/Card/SmallCard";
import {
  EllipsisOutlined,
  MailOutlined,
  SearchOutlined,
} from "@ant-design/icons";
import { Button, Col, Input, Row } from "antd";
import React from "react";
import Header from "@/components/header/header";
import Dots from "@/Assest/home/dots.svg";
import Image from "next/image";
import FullScreenCard from "../Card/fullScreenCard";
import Footer from "@/components/Footer";
import Practicals from "@/components/Practicals";
import Updates from "@/components/Updates";
import { Router, useRouter } from "next/router";

function NewsLetterComponent({ data }) {
  const router = useRouter();
  const length = data.length;
  const item = data[0];
  return length > 1 ? (
    <div className="home-landing container">
      <Col xs={24} className="image-dots ">
        <Image src={Dots}></Image>
      </Col>
      <Col xs={24} className="heading-home ">
        LATEST NEWSLETTER
      </Col>
      <Row gutter={[0, 20]} className="latest-newsletter center">
        <Col lg={12} className="">
          <BigCard color={" rgba(176, 174, 172, 0.15)"} />
        </Col>
        <Col lg={12} className="small-card-holder">
          <Col lg={24} className="justify-end">
            <SmallCard />
          </Col>
          <Col lg={24} className="mt-20 justify-end ">
            <SmallCard />
          </Col>
          <Col lg={24} className="mt-20 justify-end">
            <SmallCard />
          </Col>
        </Col>
      </Row>
    </div>
  ) : (
    <div className="home-landing container">
      <Col xs={24} className="image-dots ">
        <Image src={Dots}></Image>
      </Col>
      <Col xs={24} className="heading-home ">
        LATEST NEWSLETTER
      </Col>
      <Row className="latest-newsletter center">
        <Col
          onClick={() => router.push(`/legal-newsletters/${item?.slug}`)}
          lg={24}
          className="center"
        >
          <FullScreenCard data={item} />
        </Col>
      </Row>
    </div>
  );
}

export default NewsLetterComponent;
