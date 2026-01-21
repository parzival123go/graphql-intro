const graphql = require('graphql');
const _ = require('lodash');
const Post = require('../models/Post');
const Author = require('../models/Author');

const {
    GraphQLObjectType,
    GraphQLString,
    GraphQLSchema,
    GraphQLList,
    GraphQLID
} = graphql;

const AuthorType = new GraphQLObjectType({
    name: 'Author',
    fields: () => ({
        name: { type: GraphQLString },
        posts: {
            type: new GraphQLList(PostsType),
            
            resolve(parent, args) { 
                return Post.find({author: parent.name});
            }
        }
    })
});


const PostsType = new GraphQLObjectType({
    name: 'Posts',
    fields: () => ({
        id: { type: GraphQLString },
        title: { type: GraphQLString },
        author: { type: GraphQLString },
        author_data: { 
            type: AuthorType,
            resolve(parent, args) { 
                return Author.find({name: parent.author});
            }
        },
    })
});

const Mutation = new GraphQLObjectType({
    name: 'Mutation',
    fields: {
        addPost: {
            type: PostsType,
            args: {
                id: { type: GraphQLString },
                title: { type: GraphQLString },
                author: { type: GraphQLString }
            },
            resolve(parent, args) {
                let new_post = new Post({
                    id: args.id,
                    title: args.title,
                    author: args.author
                });
                return new_post.save();

            }
        },
        addAuthor: {
            type: AuthorType,
            args: {
                id: { type: GraphQLString },
                name: { type: GraphQLString },
                description: { type: GraphQLString }
            },
            resolve(parent, args) {
                let new_author = new Author({
                    id: args.id,
                    name: args.name,
                    description: args.description
                });
                return new_author.save();

            }

        }
    }
});

const RootQuery = new GraphQLObjectType({
    name: 'RootQuery',
    fields: {
        author:{
            type: AuthorType,
            args: { id: { type: GraphQLID } },
            resolve(parent, args) {
                return Author.findById(args.id);
            }
        },
        authors: {
            type: new GraphQLList(AuthorType),
            resolve(parent, args) {
                return Author.find({});
            },
        },  
        posts: {
            type: new GraphQLList(PostsType),
            resolve(parent, args) {
                return Post.find({});
            }
        },
        post: {
            type: PostsType,
            args: { id: { type: GraphQLString } },
            resolve(parent, args) {
                return Post.findById(args.id);
            }
        }
    }
});

module.exports = new GraphQLSchema({
    query: RootQuery,
    mutation: Mutation
});