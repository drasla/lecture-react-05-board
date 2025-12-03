import styled from "styled-components";
import { useEffect, useState } from "react";
import { Link } from "react-router";

export interface Post {
    userId: number;
    id: number;
    title: string;
    body: string;
}

const Wrapper = styled.div`
    padding: 24px;
`;

const Title = styled.h1`
    margin-bottom: 20px;
`;

const List = styled.ul`
    list-style: none;
    padding: 0;
`;

const ListItem = styled.li`
    padding: 16px;
    border-bottom: 1px solid #ddd;
    
    a {
        text-decoration: none;
        color: #333;
        font-size: 18px;
        font-weight: bold;
    }
    
    &:hover {
        color: #0077ff;
    }
`;

function Home() {
    const [posts, setPosts] = useState<Post[]>([]);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/posts")
            .then((res) => res.json())
            .then((data) => {
                setPosts(data);
                setLoading(false);
            });
    }, []);

    if (loading) return <Wrapper>Loading...</Wrapper>;

    return (
        <Wrapper>
            <Title>게시판</Title>
            <List>
                {posts.map((post) => (
                    <ListItem key={post.id}>
                        <Link to={`/detail/${post.id}`}>{post.title}</Link>
                    </ListItem>
                ))}
            </List>
        </Wrapper>
    );
}

export default Home;
