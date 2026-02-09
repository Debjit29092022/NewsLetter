import { Col, Row } from "antd";
import Image from "next/image";
import React from "react";
import BigCard from "../Card/BigCard";
import Dots from "../../Assest/home/dots.svg";
import { useRouter } from "next/router";
function Practicals({ data }) {
  const router = useRouter();
  return (
    <div>
      <Row className="container practicals-component-container">
        <div>
          <Col lg={24} className="container-dots">
            <Image src={Dots} />
          </Col>
          <Col lg={24} className="practical-heading">
            PRACTICALS
          </Col>
          <Row className="card-holder-container">
            <Col className="center" xs={24} lg={11}>
              <BigCard cardData={data[0]} />
            </Col>
            <Col xs={0} lg={2}></Col>
            <Col className="center" xs={24} lg={11}>
              <BigCard cardData={data[1]} />
            </Col>
          </Row>
          <Col xs={24} className="center mt-20 show-more">
            <a className="show-more" onClick={() => router.push("/practical")}>
              SHOW MORE{" "}
            </a>
          </Col>
        </div>
      </Row>
    </div>
  );
}

export default Practicals;
