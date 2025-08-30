
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Card, Title, Paragraph, Avatar, Button, Subheading } from 'react-native-paper';
import { Post, User } from '../context/AuthContext';

interface PostCardProps {
    post: Post;
    currentUser: User | null;
    onEdit: (post: Post) => void;
    onDelete: (postId: string) => void;
    onShare: (post: Post) => void;
}

export default function PostCard({ post, currentUser, onEdit, onDelete, onShare }: PostCardProps) {
    const isOwnPost = post.author.handle === currentUser?.handle;

    return (
        <Card style={styles.card}>
            {post.originalAuthor && (
                <Card.Title 
                    title={`${post.author.name} compartilhou`}
                    left={(props) => <Avatar.Image {...props} size={24} source={{ uri: post.author.avatar }} />}
                    style={styles.sharedHeader}
                />
            )}
            <Card.Title
                title={post.originalAuthor?.name || post.author.name}
                subtitle={`@${post.originalAuthor?.handle || post.author.handle} · ${post.timestamp}`}
                left={(props) => <Avatar.Image {...props} source={{ uri: post.originalAuthor?.avatar || post.author.avatar }} />}
            />
            <Card.Content>
                <Paragraph>{post.text}</Paragraph>
                {post.image && <Card.Cover source={{ uri: post.image }} style={styles.cardCover} />}
                {post.music && (
                    <Card.Title 
                        title={post.music.title} 
                        subtitle={post.music.artist} 
                        left={(props) => <Avatar.Icon {...props} icon="music" />} 
                    />
                )}
            </Card.Content>
            <Card.Actions>
                {isOwnPost ? (
                    <>
                        <Button onPress={() => onEdit(post)}>Editar</Button>
                        <Button onPress={() => onDelete(post.id)}>Deletar</Button>
                    </>
                ) : (
                    <Button onPress={() => onShare(post)}>Compartilhar</Button>
                )}
            </Card.Actions>
        </Card>
    );
}

const styles = StyleSheet.create({
    card: { marginHorizontal: 16, marginBottom: 16 },
    cardCover: { marginTop: 16 },
    sharedHeader: { 
        borderBottomWidth: 1, 
        borderBottomColor: '#eee',
        paddingBottom: 8,
        marginBottom: 8,
    }
});
