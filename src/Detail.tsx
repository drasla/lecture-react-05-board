import { useEffect, useState } from "react";
import styled from "styled-components";
import { Link, useParams } from "react-router";
import type { Post } from "./Home.tsx";

const Wrapper = styled.div`
  padding: 24px;
`;

const Back = styled(Link)`
  display: inline-block;
  margin-bottom: 20px;
  text-decoration: none;
  color: #444;

  &:hover {
    color: #0077ff;
  }
`;

const Title = styled.h2`
  margin-bottom: 16px;
`;

const Body = styled.p`
  line-height: 1.5;
  color: #555;
`;

function Detail() {
    const { id } = useParams();
    const [post, setPost] = useState<Post | null>(null);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        if (!id) return;
        fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
            .then((res) => res.json())
            .then((data) => {
                setPost(data);
                setLoading(false);
            });
    }, [id]);

    if (loading) return <Wrapper>Loading...</Wrapper>;
    if (!post) return <Wrapper>Not found</Wrapper>;

    return (
        <Wrapper>
            <Back to="/">← 목록으로</Back>
            <Title>{post.title}</Title>
            <Body>{post.body}</Body>
        </Wrapper>
    );
}

export default Detail;