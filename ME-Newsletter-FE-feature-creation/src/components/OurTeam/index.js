import { Carousel, Col, Row } from "antd";
import Image from "next/image";
import React from "react";
import Dots from "../../Assest/home/dots.svg";
import Img1 from "../../Assest/OurTeam/img1.svg";
import Img2 from "../../Assest/OurTeam/img2.svg";
import Img3 from "../../Assest/OurTeam/img3.svg";
import Img4 from "../../Assest/OurTeam/img4.svg";
function OurTeam() {
  const contentStyle = {
    margin: "50px 400px",
    borderRadius: "12px",
    height: "400px",
    color: "#fff",
    lineHeight: "160px",
    textAlign: "center",
    background: "white",
  };
  const onChange = (e) => {};
  return (
    <Row className="our-team-main-container container">
      <Col xs={0} md={24}>
        <Col lg={24} className="dots-image-holder">
          <Image className="image" src={Dots}></Image>
        </Col>
        <Col lg={24}>
          <span className="heading">OUR TEAM</span>
        </Col>
        <Col lg={24} className="image-holder">
          <div>
            <Row>
              <Image className="image-single" src={Img1}></Image>
            </Row>
            <Row className="center image-descripton">Jiří Sichantha</Row>
            <Row className="center image-descripton-sub">CEO</Row>
          </div>
          <div>
            <Row>
              <Image className="image-single" src={Img2}></Image>
            </Row>
            <Row className="center image-descripton">Käte Yamashita</Row>
            <Row className="center image-descripton-sub">CFO</Row>
          </div>
          <div>
            <Row>
              <Image className="image-single" src={Img3}></Image>
            </Row>
            <Row className="center image-descripton">Tomáš Bennett</Row>
            <Row className="center image-descripton-sub">FOUNDER</Row>
          </div>
          <div>
            <Row>
              <Image className="image-single" src={Img4}></Image>
            </Row>
            <Row className="center image-descripton">Busisiwe Procházka</Row>
            <Row className="center image-descripton-sub">CTO, CO Founder</Row>
          </div>
        </Col>
      </Col>
      <Col xs={24} md={0}>
        <Col lg={24} className="dots-image-holder">
          <Image src={Dots}></Image>
        </Col>
        <Col xs={24} md={0}>
          <span className="heading">OUR TEAM</span>
        </Col>
        <Carousel autoplay={true} effect="scrollx" afterChange={onChange}>
          <h1>
            <Image className="image-single" src={Img1}></Image>
            <span className="image-name">Jiří Sichantha </span>
            <p className="image-role">CEO</p>
          </h1>
          <h1>
            <Image className="image-single" src={Img2}></Image>
            <span className="image-name">Käte Yamashita </span>
            <p className="image-role">CFO</p>
          </h1>
          <h1>
            <Image className="image-single" src={Img3}></Image>
            <span className="image-name">Tomáš Bennett </span>
            <p className="image-role">FOUNDER</p>
          </h1>
          <h1>
            <Image className="image-single" src={Img4}></Image>
            <span className="image-name">Busisiwe Procházka </span>
            <p className="image-role">CTO, CO Founder</p>
          </h1>
        </Carousel>
      </Col>
    </Row>
  );
}

export default OurTeam;
