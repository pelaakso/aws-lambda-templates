# Blank Java AWS Lambda template with Powertools

A blank "no-op" template for Java based AWS Lambda function.
This template includes "Lambda Powertools Java" dependencies.
The template is configured for Powertools Java v2 and uses the Log4j2 backend (`powertools-logging-log4j`) with SLF4J logger API in handler code.

The handler method accepts a string, see Invoke section on how to specify input payload for the function.

References

- [Working with Java](https://docs.aws.amazon.com/lambda/latest/dg/lambda-java.html) in AWS Lambda Developer Guide.
- [Powertools for AWS Lambda (Java)](https://docs.aws.amazon.com/powertools/java/latest/)

## Build

Use JDK 25 and run the following commands from the repository's `java/` directory.
The Maven Wrapper downloads and caches Maven on first use, so you don't need to install Maven separately.
On Windows, use `.\mvnw.cmd` in place of `./mvnw`.

| Task | Command |
| --- | --- |
| Check Maven and Java versions | `./mvnw --version` |
| Build and test this template | `./mvnw -pl :blank-java-with-powertools -am clean package` |
| Build and test all templates | `./mvnw clean package` |
| Run all tests | `./mvnw test` |
| Install artifacts in the local Maven repository | `./mvnw clean install` |
| Remove Maven build artifacts | `./mvnw clean` |

Maven writes this template's deployment ZIP to `blank-java-with-powertools/target/`.
To build all templates with Gradle, run `./gradlew clean build`.

Tested with Gradle 9.3.0.

## Deploy

Using the CDK infra in this repo.

## Invoke

Invoke requires AWS CLI v2.

```
aws --profile your-profile lambda invoke --function-name blank-java-template-with-powertools-mvn --payload '"value"' --cli-binary-format raw-in-base64-out ~/tmp/lambda-output.txt
aws --profile your-profile lambda invoke --function-name blank-java-template-with-powertools-gradle --payload '"value"' --cli-binary-format raw-in-base64-out ~/tmp/lambda-output.txt
```
