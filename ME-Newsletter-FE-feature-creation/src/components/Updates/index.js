import { Col, Divider, Row } from "antd";
import Image from "next/image";
import Dots from "../../Assest/home/dots.svg";
import React from "react";
import UpdateCard from "../Card/UpdateCard";

function Updates({ heading, data }) {
  return (
    <div>
      <Row className="updates-main-container">
        <Col xs={24} className="image-dots ">
          <Image src={Dots}></Image>
        </Col>
        <Col xs={24} className="heading-updates">
          {heading}
        </Col>
        {data?.map((item, index) => (
          <Col xs={24} lg={12} key={index} style={{ padding: "15px" }}>
            <UpdateCard iteration={index} data={item} />
            <Divider />
          </Col>
        ))}
        {/* <Col lg={24} className="center show-more mt-20">
          <span className="show-more">SHOW MORE </span>
        </Col> */}
      </Row>
    </div>
  );
}

export default Updates;
