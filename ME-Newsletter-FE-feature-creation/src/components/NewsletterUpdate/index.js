import { Col, Divider, Dropdown, message, Row } from "antd";
import Image from "next/image";
import Dots from "../../Assest/home/dots.svg";
import React from "react";
import UpdateCard from "../Card/UpdateCard";
import CollapsibleUpdates from "../Card/UpdateCollapse";
import { ArrowLeftOutlined } from "@ant-design/icons";
import fax from "../../Assest/detail/fax.svg";
import share from "../../Assest/detail/share.svg";
import copy from "@/Assest/detail/copy.svg";
import linkdin from "@/Assest/detail/linkdin.svg";
import email from "@/Assest/detail/emailDropdown.svg";
import { useRouter } from "next/router";
function NewsletterUpdate({ data }) {
  console.log(data, "final data");
  const router = useRouter();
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
          onClick={() => (
            navigator.clipboard.writeText(`${redirectBaseUri}/legal-updates`),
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
    <div>
      <Row className="main-row ">
        <Col xs={0} lg={20} className="back-btn-holder mt-20 ">
          <ArrowLeftOutlined />{" "}
          <span onClick={() => router.back()} className="back-btn">
            Back
          </span>
        </Col>
        <Col xs={0} lg={4} className="justify-end mt-20 share-fax-btn-holder">
          <Row gutter={10}>
            <Dropdown trigger={["click"]} menu={{ items }}>
              <Image src={share} />
            </Dropdown>
            <Col xs={0} md={12}>
              <Image onClick={() => window.print()} src={fax} />
            </Col>
          </Row>
        </Col>
        <Col xs={24} className="image-dots-updates mt-20">
          <Image src={Dots}></Image>
        </Col>
        <Col xs={24} className="heading-home-updates  ">
          UPDATES
        </Col>
        {data?.map((item, index) => (
          <>
            <Col xs={24}>
              <CollapsibleUpdates share={false} iteration={index} data={item} />
            </Col>
          </>
        ))}
        <Col lg={24} className="center">
          <span
            onClick={() => router.push("/legal-updates")}
            className="show-more-updates"
          >
            SHOW MORE{" "}
          </span>
        </Col>
      </Row>
    </div>
  );
}

export default NewsletterUpdate;
