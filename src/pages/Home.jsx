import {
    Box,
    Heading,
    Text,
    Button,
    Container,
    Stack,
    Image,
    Icon,
    VStack,
    HStack,
} from '@chakra-ui/react';
import { FaGithub } from 'react-icons/fa';
import { motion } from 'framer-motion';

const MotionBox = motion(Box);
const MotionHeading = motion(Heading);
const MotionText = motion(Text);

const Home = () => {
    const quotes = [
        "Code is like humor. When you have to explain it, it's bad.",
        "First, solve the problem. Then, write the code.",
        "The best way to predict the future is to create it.",
    ];

    return (
        <Box minH="calc(100vh - 200px)">
            {/* Hero Section */}
            <Container maxW={'7xl'} py={20}>
                <Stack
                    align={'center'}
                    spacing={{ base: 8, md: 12 }}
                    py={{ base: 10, md: 20 }}
                    direction={{ base: 'column', md: 'row' }}
                >
                    <Stack flex={1} spacing={{ base: 6, md: 10 }} align="center" textAlign="center">
                        <MotionHeading
                            lineHeight={1.1}
                            fontWeight={800}
                            fontSize={{ base: '4xl', sm: '5xl', lg: '7xl' }}
                            initial={{ opacity: 0, y: -30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            <Text
                                as={'span'}
                                position={'relative'}
                                bgGradient="linear(to-r, purple.400, pink.400, purple.600)"
                                bgClip="text"
                                _after={{
                                    content: "''",
                                    width: 'full',
                                    height: '25%',
                                    position: 'absolute',
                                    bottom: 2,
                                    left: 0,
                                    bg: 'purple.200',
                                    opacity: 0.3,
                                    zIndex: -1,
                                    borderRadius: 'full',
                                }}
                            >
                                Zuhaa Farooq
                            </Text>
                            <br />
                            <Text
                                as={'span'}
                                color={'purple.500'}
                                fontSize={{ base: '2xl', sm: '3xl', lg: '5xl' }}
                                mt={4}
                                display="block"
                            >
                                Web Developer
                            </Text>
                        </MotionHeading>

                        <MotionText
                            color="gray.600"
                            fontSize={{ base: 'lg', lg: 'xl' }}
                            maxW="2xl"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.3, duration: 0.6 }}
                            px={4}
                        >
                            Passionate web developer with 2 years of experience in creating beautiful and functional
                            web applications. I love turning ideas into reality through clean, efficient code.
                        </MotionText>

                        <Stack spacing={4} direction={{ base: 'column', sm: 'row' }} w="full" justify="center">
                            <Button
                                as="a"
                                href="https://github.com/zuuhhh15-tech"
                                target="_blank"
                                leftIcon={<FaGithub />}
                                rounded={'full'}
                                size={'lg'}
                                fontWeight={'bold'}
                                px={10}
                                py={7}
                                colorScheme={'purple'}
                                bg={'purple.500'}
                                boxShadow="0 10px 30px -15px rgba(168, 85, 247, 0.4)"
                                _hover={{
                                    bg: 'purple.600',
                                    transform: 'translateY(-3px)',
                                    boxShadow: '0 15px 40px -15px rgba(168, 85, 247, 0.6)',
                                }}
                                transition="all 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
                            >
                                View GitHub
                            </Button>
                            <Button
                                as="a"
                                href="#contact"
                                rounded={'full'}
                                size={'lg'}
                                fontWeight={'bold'}
                                px={10}
                                py={7}
                                variant="outline"
                                borderWidth="2px"
                                borderColor="purple.500"
                                color="purple.600"
                                _hover={{
                                    transform: 'translateY(-3px)',
                                    boxShadow: '0 15px 30px -10px rgba(168, 85, 247, 0.3)',
                                    bg: 'purple.50',
                                }}
                                transition="all 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
                            >
                                Get in Touch
                            </Button>
                        </Stack>
                    </Stack>

                    <MotionBox
                        flex={1}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2, duration: 0.6 }}
                        maxW={{ base: '300px', md: '400px' }}
                    >
                        <Box
                            position="relative"
                            _after={{
                                content: '""',
                                position: 'absolute',
                                top: '10%',
                                left: '10%',
                                width: '100%',
                                height: '100%',
                                bgGradient: 'linear(to-br, purple.400, pink.400)',
                                borderRadius: '2xl',
                                opacity: 0.2,
                                zIndex: -1,
                                filter: 'blur(40px)',
                            }}
                        >
                            <Image
                                alt={'Zuhaa Farooq'}
                                fit={'cover'}
                                align={'center'}
                                w={'100%'}
                                h={'100%'}
                                borderRadius="2xl"
                                boxShadow="2xl"
                                src={'/zuha.jpeg'}
                                border="4px solid"
                                borderColor="white"
                                bg="white"
                            />
                        </Box>
                    </MotionBox>
                </Stack>
            </Container>

            {/* Quotes Section */}
            <Box
                bgGradient="linear(to-b, purple.50, pink.50, purple.50)"
                py={20}
                position="relative"
                overflow="hidden"
            >
                <Container maxW={'7xl'} position="relative" zIndex={1}>
                    <VStack spacing={12}>
                        <Heading
                            size="2xl"
                            textAlign="center"
                            mb={8}
                            bgGradient="linear(to-r, purple.600, pink.500)"
                            bgClip="text"
                        >
                            Words to Code By
                        </Heading>
                        <Stack
                            spacing={8}
                            direction={{ base: 'column', md: 'row' }}
                            w="full"
                            justify="center"
                            align="stretch"
                        >
                            {quotes.map((quote, index) => (
                                <MotionBox
                                    key={index}
                                    flex={1}
                                    maxW={{ base: 'full', md: '400px' }}
                                    mx="auto"
                                    bg="white"
                                    p={10}
                                    borderRadius="2xl"
                                    boxShadow="xl"
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.2 + 0.4, duration: 0.5 }}
                                    _hover={{
                                        transform: 'translateY(-10px) scale(1.02)',
                                        boxShadow: '2xl',
                                    }}
                                    style={{ transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)' }}
                                    borderTop="4px solid"
                                    borderColor="purple.400"
                                >
                                    <Text
                                        fontSize="lg"
                                        fontStyle="italic"
                                        textAlign="center"
                                        color="gray.700"
                                        lineHeight="tall"
                                    >
                                        "{quote}"
                                    </Text>
                                </MotionBox>
                            ))}
                        </Stack>
                    </VStack>
                </Container>

                {/* Decorative circles */}
                <Box
                    position="absolute"
                    top="-20%"
                    right="-10%"
                    width="500px"
                    height="500px"
                    bgGradient="radial(purple.200, transparent)"
                    borderRadius="full"
                    opacity={0.3}
                    filter="blur(60px)"
                />
                <Box
                    position="absolute"
                    bottom="-20%"
                    left="-10%"
                    width="500px"
                    height="500px"
                    bgGradient="radial(pink.200, transparent)"
                    borderRadius="full"
                    opacity={0.3}
                    filter="blur(60px)"
                />
            </Box>
        </Box>
    );
};

export default Home;
