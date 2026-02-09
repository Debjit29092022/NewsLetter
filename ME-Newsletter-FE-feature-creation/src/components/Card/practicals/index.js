import { Col, Collapse, Dropdown, message, Row } from "antd";
import Image from "next/image";
import React from "react";
import Dots from "../../../Assest/home/dots.svg";
import PracticalsImage from "@/Assest/newsletterPracticals/practicalsImage.svg";
import ShareIcon from "@/Assest/Card/share.svg";
import CollapsePanel from "antd/lib/collapse/CollapsePanel";
import share from "@/Assest/detail/share.svg";
import { useRouter } from "next/router";
import copy from "@/Assest/detail/copy.svg";
import linkdin from "@/Assest/detail/linkdin.svg";
import email from "@/Assest/detail/emailDropdown.svg";
const imagepath = "http://20.193.153.222:8000";
const redirectBaseUri = "http://20.193.153.222:3000";
function Practicals({ cardData, NoCollapse }) {
  const router = useRouter();
  const data = cardData[0]?.practicals[0];
  const style = {
    fontFamily: "Helvetica Neue",
    fontStyle: "normal",
    fontWeight: 700,
    fontSize: "12px",
    lineHeight: "15px",
    color: "#0E0D5C",
  };

  const copyLink = (e, value) => {
    e.preventDefault();
    navigator.clipboard.writeText(value);
    message.success("Link copied");
  };
  console.log(data, "slug");

  const items = [
    {
      label: (
        <span
          style={style}
          onClick={(e) =>
            copyLink(e, `${redirectBaseUri}/practical/${data?.slug}`)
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
    <div>
      <Row className="practicals-the-world-main-container">
        <Collapse ghost bordered={false} collapsible="disabled">
          <CollapsePanel
            showArrow={false}
            header={
              <>
                <Col xs={24}>
                  <img
                    onClick={() => router.push(`/practical/${data?.slug}`)}
                    className="w-100 h-100 dynamic-image"
                    src={`${imagepath}${data?.image}`}
                  />
                </Col>
                <Row className="content-holder">
                  <Col xs={24} className="space-between image-date-holder">
                    <span className="date">{data?.publish}</span>
                    <Dropdown trigger={["hover"]} menu={{ items }}>
                      <Image src={share} />
                    </Dropdown>
                  </Col>
                  <Col
                    xs={24}
                    className="content"
                    onClick={() => router.push(`/practical/${data?.slug}`)}
                  >
                    {data?.title}
                  </Col>
                  <Col xs={24} className="read-more fs-12 mt-12">
                    {" "}
                    <a
                      className="read-more"
                      onClick={() =>
                        NoCollapse && router.push(`/practical/${data?.slug}`)
                      }
                    >
                      READ MORE{" "}
                    </a>
                  </Col>
                </Row>
              </>
            }
          >
            {!NoCollapse && <Row>{data?.description}</Row>}
          </CollapsePanel>
        </Collapse>
      </Row>
    </div>
  );
}

export default Practicals;
