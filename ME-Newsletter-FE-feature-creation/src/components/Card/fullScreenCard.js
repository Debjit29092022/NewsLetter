import { Col, Dropdown, message, Row } from "antd";
import React from "react";
import cardImage from "@/Assest/Card/Card2.svg";
import share from "@/Assest/detail/share.svg";
import Image from "next/image";
import Item from "antd/lib/list/Item";
import copy from "@/Assest/detail/copy.svg";
import linkdin from "@/Assest/detail/linkdin.svg";
import email from "@/Assest/detail/emailDropdown.svg";
function fullScreenCard({ data, iteration }) {
  const redirectBaseUri = "http://20.193.153.222:3000";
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
        <span
          style={style}
          onClick={(e) => (
            e.preventDefault(),
            navigator.clipboard.writeText(
              `${redirectBaseUri}/legal-newsletters/${data?.slug}`
            ),
            message.success("Link Copied")
          )}
        >
          <Image src={copy} className="m-10" />
          <span>Copy Link</span>
        </span>
      ),
      key: "0",
    },
    {
      label: (
        <a
          href="mailto:email@example.com"
          target="_blank"
          rel="noreferrer"
          style={style}
        >
          <Image src={email} className="m-10" />
          <span>Send Mail</span>
        </a>
      ),
      key: "1",
    },
    {
      label: (
        <a
          target="_blank"
          rel="noreferrer"
          href="https://www.linkedin.com/sharing/share-offsite/?url=http://www.wikipedia.org/"
          style={style}
        >
          <Image src={linkdin} className="m-10" />
          Share on Linkedin
        </a>
      ),
      key: "3",
    },
  ];
  return (
    <div className="full-screen-card-main-container ">
      <Row className="space-between">
        <Col xs={24} lg={11}>
          <Image src={cardImage} className="w-100 h-100" />
        </Col>
        <Col xs={24} lg={11} className="p-20">
          <Row>
            <Col xs={20} className="heading">
              {data?.title}
            </Col>
            <Col xs={2}></Col>
            <Dropdown trigger={["hover"]} menu={{ items }}>
              <Image src={share} />
            </Dropdown>
          </Row>
          <Row className="mt-20 space-between">
            {/* <span className="region">{item?.coun}</span> */}
            <span className="date">
              | {data?.publish} | {data?.time_to_read} min read
            </span>
          </Row>
          <Row className="content mt-20">{data?.description}</Row>
          <Row className="read-more mt-20">Read More</Row>
        </Col>
      </Row>
    </div>
  );
}

export default fullScreenCard;
