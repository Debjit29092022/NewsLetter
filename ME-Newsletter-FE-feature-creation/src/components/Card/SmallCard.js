import { Col, Row } from "antd";
import Image from "next/image";
import React from "react";
import img from "../../Assest/Card/SmallCard/image.svg";

function SmallCard({ showNum }) {
  return (
    <div className="small-card-main-container">
      <Row className="main-row">
        <Col>
          <Image className="image w-100 h-100" src={img}></Image>
        </Col>
        <Col className="content-holder">
          <Col className="space-between">
            <span className="heading">
              UAE’s new corporate tax announced in January 2021,
              <span className="excess-content">
                will continue to stay at 9% for the near future.
              </span>
            </span>
            <span
              style={{ display: showNum ? "none" : "block" }}
              className="number"
            >
              02
            </span>
          </Col>
          <Col className="space-between">
            <span className="region">UAE</span>
            <span className="date">| 2023 Jan 24 | 8 min read</span>
          </Col>
          <Col className="content">
            The world is constantly evolving, and it can be difficult to keep up
            with the latest news
            <span className="excess-content">
              and events affecting our global community.
            </span>
          </Col>
          <Col xs={0} md={12} className="read-more">
            <a className="read-more">READ MORE</a>
          </Col>
        </Col>
      </Row>
    </div>
  );
}

export default SmallCard;
