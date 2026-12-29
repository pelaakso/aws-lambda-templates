# Blank Java AWS Lambda template

A blank "no-op" template for Java based AWS Lambda function.
This template includes only minimal dependencies to build a Java based function.

- `aws-lambda-java-core`: core classes
- `aws-lambda-java-events`: predefined Java classes for various events that a Lambda function can receive
- `aws-lambda-java-log4j2`: for logging

The handler method accepts a string, see Invoke section on how to specify input payload for the function.

References

- [Working with Java](https://docs.aws.amazon.com/lambda/latest/dg/lambda-java.html) in AWS Lambda Developer Guide.

## Build

Use JDK 25 and run the following commands from the repository's `java/` directory.
The Maven Wrapper downloads and caches Maven on first use, so you don't need to install Maven separately.
On Windows, use `.\mvnw.cmd` in place of `./mvnw`.

| Task | Command |
| --- | --- |
| Check Maven and Java versions | `./mvnw --version` |
| Build and test this template | `./mvnw -pl :blank-java -am clean package` |
| Build and test all templates | `./mvnw clean package` |
| Run all tests | `./mvnw test` |
| Install artifacts in the local Maven repository | `./mvnw clean install` |
| Remove Maven build artifacts | `./mvnw clean` |

Maven writes this template's deployment ZIP to `blank-java/target/`.
To build all templates with Gradle, run `./gradlew clean build`.

Tested with Gradle 9.3.0.

## Deploy

Using the CDK infra in this repo.

## Invoke

Might require AWS CLI v2.

```
aws --profile your-profile lambda invoke --function-name blank-java-template-mvn --payload '"value"' --cli-binary-format raw-in-base64-out ~/tmp/lambda-output.txt
aws --profile your-profile lambda invoke --function-name blank-java-template-snapstart-mvn:current --payload '"value"' --cli-binary-format raw-in-base64-out ~/tmp/lambda-output.txt
aws --profile your-profile lambda invoke --function-name blank-java-template-gradle --payload '"value"' --cli-binary-format raw-in-base64-out ~/tmp/lambda-output.txt
```
