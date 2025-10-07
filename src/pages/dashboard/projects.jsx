import React from "react";
import {
    Card,
    CardBody,
    CardHeader,
    CardFooter,
    Avatar,
    Typography,
    Tabs,
    TabsHeader,
    Tab,
    Switch,
    Tooltip,
    Button,
} from "@material-tailwind/react";
import { projectsData } from "@/data";
import {Link} from "react-router-dom";

export function Projects(){
    return (
        <>
        <Card className="mx-3 -mt-16 mb-6 lg:mx-4 border border-blue-gray-100">
            <div className="mt-6 grid grid-cols-1 gap-12 md:grid-cols-2 xl:grid-cols-4">
                {projectsData.map(
                    ({img, title, description, tag, route, members}) => (
                        <Card key={title} color="transparent" shadow={false}>
                            <CardHeader
                                floated={false}
                                color="gray"
                                className="mx-0 mt-0 mb-4 h-64 xl:h-40"
                            >
                                <img
                                    src={img}
                                    alt={title}
                                    className="h-full w-full object-cover"
                                />
                            </CardHeader>
                            <CardBody className="py-0 px-1">
                                <Typography
                                    variant="small"
                                    className="font-normal text-blue-gray-500"
                                >
                                    {tag}
                                </Typography>
                                <Typography
                                    variant="h5"
                                    color="blue-gray"
                                    className="mt-1 mb-2"
                                >
                                    {title}
                                </Typography>
                                <Typography
                                    variant="small"
                                    className="font-normal text-blue-gray-500"
                                >
                                    {description}
                                </Typography>
                            </CardBody>
                            <CardFooter className="mt-6 flex items-center justify-between py-0 px-1">
                                <Link to={route}>
                                    <Button variant="outlined" size="sm">
                                        view project
                                    </Button>
                                </Link>
                                <div>
                                    {members.map(({img, name}, key) => (
                                        <Tooltip key={name} content={name}>
                                            <Avatar
                                                src={img}
                                                alt={name}
                                                size="xs"
                                                variant="circular"
                                                className={`cursor-pointer border-2 border-white ${
                                                    key === 0 ? "" : "-ml-2.5"
                                                }`}
                                            />
                                        </Tooltip>
                                    ))}
                                </div>
                            </CardFooter>
                        </Card>
                    )
                )}
            </div>
        </Card>
    </>
)
    ;
}