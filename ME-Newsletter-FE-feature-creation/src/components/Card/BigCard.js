import { Card, Col, Dropdown, message, Row } from "antd";
import Image from "next/image";
import React, { useState } from "react";
import CardImage from "../../Assest/Card/Card2.svg";
import share from "@/Assest/detail/share.svg";
import copy from "@/Assest/detail/copy.svg";
import linkdin from "@/Assest/detail/linkdin.svg";
import email from "@/Assest/detail/emailDropdown.svg";
import { useRouter } from "next/router";
function BigCard({ color, cardData }) {
  const publish = cardData?.publish.slice(0, 10);
  const redirectBaseUri = "http://20.193.153.222:3000";
  const router = useRouter();
  const style = {
    fontFamily: "Helvetica Neue",
    fontStyle: "normal",
    fontWeight: 700,
    fontSize: "12px",
    lineHeight: "15px",
    color: "#0E0D5C",
  };
  const copyLink = (e, value) => {
    console.log(value, "___________");
    e.preventDefault();
    navigator.clipboard.writeText(value);
    message.success("Link copied");
  };
  const items = [
    {
      label: (
        <span
          style={style}
          onClick={(e) =>
            copyLink(e, `${redirectBaseUri}/practical/${cardData?.slug}`)
          }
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
    <div className="card-main-container ">
      <Col lg={24} className="content-holder">
        <Col xs={24} onClick={() => router.push(`/practical/${cardData.slug}`)}>
          <Image className="image w-100 h-100" src={CardImage}></Image>
        </Col>
        <Col xs={24} className="space-between mt-20 heading-holder">
          <div
            onClick={() => router.push(`/practical/${cardData.slug}`)}
            className="heading "
          >
            {cardData?.title}
          </div>
          <Dropdown trigger={["click"]} menu={{ items }}>
            <Image src={share} />
          </Dropdown>
        </Col>
        <Col xs={24} className="space-between">
          {cardData?.region ? <div className="region">UAE</div> : ""}
          <div className="date">
            {publish}&nbsp;|&nbsp;{cardData?.time_to_read}&nbsp; min read
          </div>
        </Col>
        <Col
          onClick={() => router.push(`/practical/${cardData.slug}`)}
          className="content mt-20"
          xs={24}
        >
          {cardData?.description}
        </Col>
        <a
          onClick={() => router.push(`/practical/${cardData.slug}`)}
          className="read-more mt-20"
        >
          READ MORE
        </a>
      </Col>
    </div>
  );
}

export default BigCard;
