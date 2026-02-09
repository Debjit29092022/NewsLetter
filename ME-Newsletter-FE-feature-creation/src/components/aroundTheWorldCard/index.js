import { Col, Row } from "antd";
import Image from "next/image";
import { useRouter } from "next/router";
import React from "react";
import Dots from "../../Assest/home/dots.svg";
import AroundTheWorldCard from "../Card/AroundTheWorld/index";
function AroundTheWorld({ data }) {
  const router = useRouter();
  return (
    <div>
      <Row className="around-the-world-main-container">
        <Col xs={24}>
          <Image src={Dots} />
        </Col>
        <Col xs={24} className="heading">
          AROUND THE WORLD
        </Col>
        {data?.map((item, index) => (
          <Col xs={24} className="card-holder" key={index}>
            <AroundTheWorldCard iteration={index} cardData={item} />
          </Col>
        ))}
        <Col xs={24} className="show-more center mt-20">
          <a
            className="show-more"
            onClick={() => router.push("/news-around-the-world")}
          >
            SHOW MORE{" "}
          </a>
        </Col>
      </Row>
    </div>
  );
}

export default AroundTheWorld;
