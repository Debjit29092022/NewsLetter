import { LogoutOutlined, SearchOutlined } from "@ant-design/icons";
import { Col, Collapse, Dropdown, Input, Row } from "antd";
import React, { useState } from "react";
const { Header, Content, Footer } = Layout;
import { Breadcrumb, Layout, Menu, theme } from "antd";
import Logo from "../../Assest/Header/logo.svg";
import menuLines from "../../Assest/Header/MenuLines.svg";
import Image from "next/image";
import { useRouter } from "next/router";
function Navbar() {
  const router = useRouter();
  const [activeBtn, setactiveBtn] = useState();
  return (
    <div className="header-main-container">
      <div className="container">
        <Row className="header-row align-center">
          <Col onClick={() => router.push("/")}>
            <Image alt="logo" src={Logo} />
          </Col>
          <Row className="inner-row">
            {/* <Col className="align-center space-around" xs={6}>
                <a
                  onClick={() => setactiveBtn(1)}
                  className={`${
                    activeBtn == 1 ? "activeBtn" : "non-activeBtn"
                  }`}
                >
                  Home
                </a>
                <a
                  className={`${
                    activeBtn == 2 ? "activeBtn" : "non-activeBtn"
                  }`}
                  onClick={() => setactiveBtn(2)}
                >
                  Newsletter
                </a>
              </Col> */}
            <Col className="input-holder" xs={0} lg={16}>
              {/* <Input
                suffix={<SearchOutlined />}
                className="input-field"
                placeholder="Search here"
                size="small"
              /> */}
            </Col>
          </Row>

          {/* <Dropdown trigger={["click"]}>
            <Col xs={2} md={0}>
              <Image alt="multilines" src={menuLines}></Image>
            </Col>
          </Dropdown> */}
        </Row>
      </div>
    </div>
  );
}

export default Navbar;
